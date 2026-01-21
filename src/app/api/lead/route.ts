import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { leadRequestSchema, formatZodError } from '@/lib/validations';
import { leadRateLimiter, getClientIp, checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    // Rate limiting check
    const clientIp = getClientIp(req);
    const rateLimitResult = await checkRateLimit(leadRateLimiter, clientIp);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded. Please try again later.',
          retryAfter: rateLimitResult.reset,
        },
        {
          status: 429,
          headers: {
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
      return NextResponse.json(
        { error: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    const validation = leadRequestSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: formatZodError(validation.error),
        },
        { status: 400 }
      );
    }

    const {
      email,
      firstName,
      phone,
      sessionId,
      propertyAddress,
      propertyType,
      amenityTier,
      marketingConsent,
    } = validation.data;

    // Verify session exists before creating lead
    const { data: session, error: sessionError } = await supabase
      .from('design_sessions')
      .select('id, status')
      .eq('id', sessionId)
      .single();

    if (sessionError || !session) {
      console.error('Session lookup failed:', sessionError?.message, sessionError?.code);
      return NextResponse.json(
        { error: 'Invalid session. Please restart the design process.' },
        { status: 400 }
      );
    }

    // Use upsert with onConflict to handle race conditions
    // This requires the unique constraint on (email, session_id) to be set up
    const { data: lead, error } = await supabase
      .from('leads')
      .upsert(
        {
          email,
          first_name: firstName,
          phone: phone || null,
          session_id: sessionId,
          property_address: propertyAddress,
          property_type: propertyType,
          amenity_tier: amenityTier,
          marketing_consent: marketingConsent,
        },
        {
          onConflict: 'email,session_id',
          ignoreDuplicates: false,
        }
      )
      .select()
      .single();

    if (error) {
      console.error('Failed to create/update lead:', error.message, error.code, error.details, error.hint);

      // Handle specific error cases
      if (error.code === '23503') {
        // Foreign key violation - session doesn't exist
        return NextResponse.json(
          { error: 'Invalid session. Please restart the design process.' },
          { status: 400 }
        );
      }

      return NextResponse.json(
        { error: `Failed to save: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error) {
    console.error('Lead API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
