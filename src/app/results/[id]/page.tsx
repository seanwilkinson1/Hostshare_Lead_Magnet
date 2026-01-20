'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import type { PropertyType, AmenityTier, Amenity } from '@/lib/types';
import { TIER_INFO, getPropertyTypeInfo } from '@/lib/amenities';
import { cn } from '@/lib/cn';

interface SessionData {
  id: string;
  location_lat: number;
  location_lng: number;
  location_address: string;
  property_type: PropertyType;
  amenity_tier: AmenityTier;
  satellite_image_url: string;
  site_plan_image_url: string;
  amenities: Amenity[];
  status: string;
}

export default function ResultsPage() {
  const params = useParams();
  const sessionId = params.id as string;
  const [session, setSession] = useState<SessionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'plan' | 'satellite'>('plan');

  useEffect(() => {
    async function fetchSession() {
      const { data, error } = await supabase
        .from('design_sessions')
        .select('*')
        .eq('id', sessionId)
        .single();

      if (error || !data) {
        setError('Design not found');
        setIsLoading(false);
        return;
      }

      setSession(data as SessionData);
      setIsLoading(false);
    }

    fetchSession();
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <svg
          className="h-8 w-8 animate-spin text-green-600"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Design Not Found</h1>
          <p className="mt-2 text-gray-600">
            This design may have expired or doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Create a New Design
          </Link>
        </div>
      </div>
    );
  }

  const propertyTypeInfo = getPropertyTypeInfo(session.property_type);
  const tierInfo = TIER_INFO[session.amenity_tier];
  const amenities = session.amenities || [];

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-xl font-bold text-gray-900">
            Hostshare
          </Link>
          <Link
            href="/"
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Create New Design
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Title Section */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            Your design is ready!
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Your Exterior Design Plan
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {session.location_address}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {/* Site Plan / Before-After */}
          <div className="lg:col-span-2">
            {/* Toggle */}
            <div className="mb-4 flex items-center justify-center gap-2">
              <button
                onClick={() => setViewMode('plan')}
                className={cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition',
                  viewMode === 'plan'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                Site Plan
              </button>
              <button
                onClick={() => setViewMode('satellite')}
                className={cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition',
                  viewMode === 'satellite'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                Original Satellite
              </button>
            </div>

            {/* Image Display */}
            <div className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl">
              <Image
                src={
                  viewMode === 'plan'
                    ? session.site_plan_image_url || session.satellite_image_url
                    : session.satellite_image_url
                }
                alt={viewMode === 'plan' ? 'Site plan' : 'Satellite view'}
                width={800}
                height={800}
                className="aspect-square w-full object-cover"
                unoptimized
              />
            </div>

            {/* Property Info */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <span className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm">
                <span className="text-lg">{propertyTypeInfo.icon}</span>
                {propertyTypeInfo.label}
              </span>
              <span className="flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800">
                {tierInfo.label} • {tierInfo.roiContext}
              </span>
            </div>
          </div>

          {/* Amenity Legend */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Included Amenities
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                {tierInfo.subtitle} • {tierInfo.investmentRange}
              </p>

              <div className="mt-6 space-y-4">
                {amenities.map((amenity, index) => (
                  <div
                    key={amenity.id}
                    className="rounded-lg border border-gray-100 bg-gray-50 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {amenity.name}
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                          {amenity.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                            {amenity.roiImpact}
                          </span>
                          <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                            {amenity.costRange}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-green-600 to-green-700 p-8 text-center text-white sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to Transform Your Property?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-green-100">
            Our team of STR optimization experts can help you prioritize
            improvements, find contractors, and maximize your rental income.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://hostshare.co/consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl bg-white px-8 py-4 text-lg font-semibold text-green-700 shadow-lg transition hover:bg-green-50 sm:w-auto"
            >
              Book a Free Consultation
            </a>
            <Link
              href="/"
              className="w-full rounded-xl border-2 border-white/30 px-8 py-4 text-lg font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Try Another Design
            </Link>
          </div>
        </div>

        {/* ROI Summary */}
        <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-8">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Potential ROI Impact
          </h2>
          <p className="mt-2 text-center text-gray-600">
            Based on industry data for {propertyTypeInfo.label.toLowerCase()}{' '}
            properties
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl bg-green-50 p-6 text-center">
              <p className="text-3xl font-bold text-green-600">
                {tierInfo.roiContext}
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Expected revenue increase
              </p>
            </div>
            <div className="rounded-xl bg-blue-50 p-6 text-center">
              <p className="text-3xl font-bold text-blue-600">
                {amenities.length}
              </p>
              <p className="mt-2 text-sm text-gray-600">Amenities recommended</p>
            </div>
            <div className="rounded-xl bg-purple-50 p-6 text-center">
              <p className="text-3xl font-bold text-purple-600">
                {tierInfo.investmentRange}
              </p>
              <p className="mt-2 text-sm text-gray-600">Estimated investment</p>
            </div>
          </div>
        </div>

        {/* Share/Save Section */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Bookmark this page to return to your design. Link:{' '}
            <span className="font-mono text-gray-700">
              {typeof window !== 'undefined' ? window.location.href : ''}
            </span>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Hostshare. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
