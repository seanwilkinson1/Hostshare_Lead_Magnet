import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { PropertyType, AmenityTier } from '@/lib/types';

interface LeadRequest {
  email: string;
  firstName: string;
  phone?: string;
  sessionId: string;
  propertyAddress: string;
  propertyType: PropertyType;
  amenityTier: AmenityTier;
  marketingConsent: boolean;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadRequest;
    const {
      email,
      firstName,
      sessionId,
      propertyAddress,
      propertyType,
      amenityTier,
      marketingConsent,
    } = body;

    // Validate required fields
    if (!email || !firstName || !sessionId || !propertyAddress) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Check if email already exists for this session (prevent duplicates)
    const { data: existingLead } = await supabase
      .from('leads')
      .select('id')
      .eq('email', email)
      .eq('session_id', sessionId)
      .single();

    if (existingLead) {
      // Lead already exists, just return success
      return NextResponse.json({ success: true, leadId: existingLead.id });
    }

    // Insert lead
    const { data: lead, error } = await supabase
      .from('leads')
      .insert({
        email,
        first_name: firstName,
        phone: body.phone || null,
        session_id: sessionId,
        property_address: propertyAddress,
        property_type: propertyType,
        amenity_tier: amenityTier,
        marketing_consent: marketingConsent,
      })
      .select()
      .single();

    if (error) {
      console.error('Failed to create lead:', error);
      return NextResponse.json(
        { error: 'Failed to save lead' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error) {
    console.error('Lead API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
