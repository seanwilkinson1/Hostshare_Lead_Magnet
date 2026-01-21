import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { supabase } from '@/lib/supabase';
import { AMENITY_MATRIX } from '@/lib/amenities';
import { generateRateLimiter, getClientIp, checkRateLimit } from '@/lib/rate-limit';
import type { Amenity, PropertyType, AmenityTier } from '@/lib/types';

const MAX_REGENERATIONS = 3;

export async function POST(req: NextRequest) {
  // Rate limiting check
  const clientIp = getClientIp(req);
  const rateLimitResult = await checkRateLimit(generateRateLimiter, clientIp);

  if (!rateLimitResult.success) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please try again later.' },
      { status: 429 }
    );
  }

  // Parse request body
  let body: { sessionId: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { sessionId } = body;
  if (!sessionId) {
    return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
  }

  // Fetch existing session
  const { data: session, error: fetchError } = await supabase
    .from('design_sessions')
    .select('*')
    .eq('id', sessionId)
    .single();

  if (fetchError || !session) {
    return NextResponse.json({ error: 'Session not found' }, { status: 404 });
  }

  // Check regeneration count
  const currentCount = session.regeneration_count || 0;
  if (currentCount >= MAX_REGENERATIONS) {
    return NextResponse.json(
      { error: 'Maximum regenerations reached', maxReached: true },
      { status: 400 }
    );
  }

  try {
    // Fetch satellite image
    const { location_lat: lat, location_lng: lng, property_type: propertyType, amenity_tier: amenityTier } = session;
    const zoom = 19;

    const satelliteProxyUrl = `/api/satellite?lat=${lat}&lng=${lng}&zoom=${zoom}`;
    const satelliteResponse = await fetch(new URL(satelliteProxyUrl, req.url).toString());

    if (!satelliteResponse.ok) {
      throw new Error('Failed to fetch satellite image');
    }

    const satelliteBuffer = await satelliteResponse.arrayBuffer();
    const satelliteBase64 = Buffer.from(satelliteBuffer).toString('base64');

    // Get amenities
    const amenities: Amenity[] = AMENITY_MATRIX[propertyType as PropertyType][amenityTier as AmenityTier];
    const amenityLabels = amenities
      .map((a, i) => `${i + 1}. "${a.name}" - ${a.description}`)
      .join('\n');

    // Initialize Gemini
    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      throw new Error('Gemini API key not configured');
    }

    const ai = new GoogleGenAI({ apiKey: geminiKey });

    // Generate site plan with amenity NAMES as labels
    const prompt = `
      Redesign this satellite aerial view of a ${propertyType} property into a professional architectural site plan.

      **Requirements:**
      - Create a **Professional 2D Top-Down Architectural Landscape Site Plan**.
      - RETAIN THE EXACT SHAPE AND BOUNDARIES of the property shown in the input image.
      - Render in a high-quality, artistic "watercolor and marker" architectural illustration style.

      **CRITICAL - Label each amenity with its NAME and NUMBER exactly as listed below:**
      ${amenityLabels}

      **Labeling Instructions:**
      - Place a circled number (①, ②, ③, ④) next to each amenity
      - The numbers MUST correspond to this exact order:
        ${amenities.map((a, i) => `${i + 1} = ${a.name}`).join(', ')}
      - Position amenities logically on the property

      **Visual Style:**
      - Clean architectural line drawing aesthetic
      - White/cream background with dark line work
      - Property boundary marked with dashed line
      - Existing building shown as solid outline
      - Include north arrow and scale reference
      - Professional landscape architecture quality

      Property Address: ${session.location_address}

      Do not change the camera angle. Keep it strict 2D Plan View from directly above.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/png', data: satelliteBase64 } },
          { text: prompt }
        ]
      },
    });

    // Extract generated image
    let sitePlanImageUrl = session.satellite_image_url;

    const parts = response.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData) {
        const mimeType = part.inlineData.mimeType || 'image/png';
        const imageData = part.inlineData.data;
        sitePlanImageUrl = `data:${mimeType};base64,${imageData}`;
        break;
      }
    }

    // Update session with new image and increment count
    const { error: updateError } = await supabase
      .from('design_sessions')
      .update({
        site_plan_image_url: sitePlanImageUrl,
        regeneration_count: currentCount + 1,
      })
      .eq('id', sessionId);

    if (updateError) {
      console.error('Failed to update session:', updateError);
      // RLS policy may prevent updates to completed sessions
      // The image was still generated, so return it even if DB update fails
      console.warn('DB update failed but image generated - returning image anyway');
    }

    return NextResponse.json({
      success: true,
      sitePlanImageUrl,
      regenerationCount: currentCount + 1,
      remainingRegenerations: MAX_REGENERATIONS - (currentCount + 1),
    });
  } catch (error) {
    console.error('Regeneration error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Regeneration failed' },
      { status: 500 }
    );
  }
}
