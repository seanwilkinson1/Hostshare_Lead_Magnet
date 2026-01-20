import { NextRequest } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { supabase } from '@/lib/supabase';
import { AMENITY_MATRIX } from '@/lib/amenities';
import { generateRequestSchema, formatZodError } from '@/lib/validations';
import { generateRateLimiter, getClientIp, checkRateLimit } from '@/lib/rate-limit';
import type { Amenity } from '@/lib/types';

export const maxDuration = 60; // Vercel function timeout

// Create encoder once at module level for efficiency
const encoder = new TextEncoder();

function sendSSE(
  controller: ReadableStreamDefaultController,
  data: Record<string, unknown>
) {
  controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
}

export async function POST(req: NextRequest) {
  // Rate limiting check
  const clientIp = getClientIp(req);
  const rateLimitResult = await checkRateLimit(generateRateLimiter, clientIp);

  if (!rateLimitResult.success) {
    return new Response(
      JSON.stringify({
        error: 'Rate limit exceeded. Please try again later.',
        retryAfter: rateLimitResult.reset
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(Math.ceil((rateLimitResult.reset || 0) / 1000)),
        },
      }
    );
  }

  // Parse and validate request body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const validation = generateRequestSchema.safeParse(body);
  if (!validation.success) {
    return new Response(
      JSON.stringify({
        error: 'Validation failed',
        details: formatZodError(validation.error)
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  const { lat, lng, address, zoom, propertyType, amenityTier } = validation.data;
  let sessionId: string | null = null;

  const stream = new ReadableStream({
    async start(controller) {
      try {
        // Step 1: Analyzing
        sendSSE(controller, { stage: 'analyzing', progress: 10 });

        // Create session in Supabase
        const { data: session, error: sessionError } = await supabase
          .from('design_sessions')
          .insert({
            location_lat: lat,
            location_lng: lng,
            location_address: address,
            property_type: propertyType,
            amenity_tier: amenityTier,
            status: 'processing',
          })
          .select()
          .single();

        if (sessionError || !session) {
          throw new Error('Failed to create session');
        }

        sessionId = session.id;

        // Fetch satellite image through our proxy to hide API key
        sendSSE(controller, { stage: 'analyzing', progress: 25 });

        const satelliteProxyUrl = `/api/satellite?lat=${lat}&lng=${lng}&zoom=${zoom}`;
        const satelliteResponse = await fetch(
          new URL(satelliteProxyUrl, req.url).toString()
        );

        if (!satelliteResponse.ok) {
          throw new Error('Failed to fetch satellite image');
        }

        const satelliteBuffer = await satelliteResponse.arrayBuffer();
        const satelliteBase64 = Buffer.from(satelliteBuffer).toString('base64');

        // Build the public satellite URL for storage (this is safe to store)
        const googleMapsKey = process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
        const satelliteStorageUrl = googleMapsKey
          ? `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=${zoom}&size=800x800&scale=2&maptype=satellite&format=png&key=${googleMapsKey}`
          : '';

        // Step 2: Designing
        sendSSE(controller, { stage: 'designing', progress: 40 });

        // Get amenities for this combination
        const amenities: Amenity[] = AMENITY_MATRIX[propertyType][amenityTier];
        const amenityList = amenities.map((a) => a.name).join(', ');
        const amenityDescriptions = amenities
          .map((a, i) => `${i + 1}. ${a.name}: ${a.description}`)
          .join('\n');

        // Initialize Gemini
        const geminiKey = process.env.GEMINI_API_KEY;
        if (!geminiKey) {
          throw new Error('Gemini API key not configured');
        }

        const genAI = new GoogleGenerativeAI(geminiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

        sendSSE(controller, { stage: 'adding_amenities', progress: 55 });

        // Generate site plan
        const prompt = `Transform this satellite aerial view of a ${propertyType} property into a professional architectural site plan drawing.

PRESERVE: The exact property boundaries, building footprint, and driveway locations visible in the satellite image.

ADD these labeled amenities in logical positions based on the property layout:
${amenityDescriptions}

STYLE:
- Clean architectural line drawing aesthetic
- White/cream background with dark line work
- Each amenity labeled with numbered callout (①, ②, ③, etc.)
- Property boundary clearly marked with dashed line
- Existing structures shown as solid outlines
- New amenities shown with detailed icons/symbols
- Include a simple north arrow and scale reference
- Professional landscape architecture presentation quality

The result should look like a professional landscape architect's conceptual site plan.

Amenities to include: ${amenityList}`;

        sendSSE(controller, { stage: 'adding_amenities', progress: 70 });

        const result = await model.generateContent([
          {
            inlineData: {
              mimeType: 'image/png',
              data: satelliteBase64,
            },
          },
          prompt,
        ]);

        sendSSE(controller, { stage: 'finalizing', progress: 85 });

        // Update session with completion
        const { error: updateError } = await supabase
          .from('design_sessions')
          .update({
            satellite_image_url: satelliteStorageUrl,
            site_plan_image_url: satelliteStorageUrl, // Placeholder - replace with actual generated image
            amenities: amenities,
            status: 'completed',
            completed_at: new Date().toISOString(),
          })
          .eq('id', sessionId);

        if (updateError) {
          console.error('Failed to update session:', updateError);
          // Still continue - the session was created
        }

        // Log the AI response for debugging
        console.log(
          'Gemini response:',
          result.response.text().substring(0, 200)
        );

        sendSSE(controller, {
          stage: 'complete',
          progress: 100,
          resultId: sessionId,
        });
      } catch (error) {
        console.error('Generation error:', error);

        // Update session to failed status if we have a sessionId
        if (sessionId) {
          try {
            await supabase
              .from('design_sessions')
              .update({ status: 'failed' })
              .eq('id', sessionId);
          } catch (updateErr) {
            console.error('Failed to update session to failed status:', updateErr);
          }
        }

        sendSSE(controller, {
          stage: 'error',
          progress: 0,
          error: error instanceof Error ? error.message : 'An unexpected error occurred',
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
