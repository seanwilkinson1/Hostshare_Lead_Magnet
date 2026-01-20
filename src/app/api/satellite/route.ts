import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validate query parameters
const querySchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  zoom: z.coerce.number().int().min(17).max(21).default(19),
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  // Validate parameters
  const validation = querySchema.safeParse({
    lat: searchParams.get('lat'),
    lng: searchParams.get('lng'),
    zoom: searchParams.get('zoom') || 19,
  });

  if (!validation.success) {
    return NextResponse.json(
      { error: 'Invalid parameters' },
      { status: 400 }
    );
  }

  const { lat, lng, zoom } = validation.data;

  // Use server-side API key (not NEXT_PUBLIC_)
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Google Maps API key not configured' },
      { status: 500 }
    );
  }

  const satelliteUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=${zoom}&size=800x800&scale=2&maptype=satellite&format=png&key=${apiKey}`;

  try {
    const response = await fetch(satelliteUrl);

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch satellite image' },
        { status: response.status }
      );
    }

    const imageBuffer = await response.arrayBuffer();

    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=86400', // Cache for 24 hours
      },
    });
  } catch (error) {
    console.error('Satellite image fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch satellite image' },
      { status: 500 }
    );
  }
}
