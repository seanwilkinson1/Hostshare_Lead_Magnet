'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { TIER_INFO, AMENITY_MATRIX } from '@/lib/amenities';
import type { AmenityTier, PropertyType } from '@/lib/types';
import { cn } from '@/lib/cn';

function AmenityTierContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedTier, setSelectedTier] = useState<AmenityTier | null>(null);
  const [expandedTier, setExpandedTier] = useState<AmenityTier | null>(null);

  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const address = searchParams.get('address');
  const zoom = searchParams.get('zoom') || '19';
  const propertyType = searchParams.get('type') as PropertyType;

  // Redirect if missing params
  useEffect(() => {
    if (!lat || !lng || !address || !propertyType) {
      router.push('/address');
    }
  }, [lat, lng, address, propertyType, router]);

  if (!lat || !lng || !address || !propertyType) {
    return null;
  }

  const tiers: AmenityTier[] = ['essential', 'competitive', 'luxury'];

  const handleContinue = async () => {
    if (!selectedTier) return;

    const params = new URLSearchParams({
      lat,
      lng,
      address,
      zoom,
      type: propertyType,
      tier: selectedTier,
    });
    router.push(`/processing?${params.toString()}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Progress Bar */}
      <div className="mx-auto max-w-3xl px-4 pt-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-green-600">Step 4 of 5</span>
          <Link
            href={`/property-type?lat=${lat}&lng=${lng}&address=${encodeURIComponent(address)}&zoom=${zoom}`}
            className="text-gray-500 transition hover:text-gray-700"
          >
            ← Back
          </Link>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-green-600 transition-all duration-500"
            style={{ width: '80%' }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose your amenity level
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
            Select the investment tier that fits your goals. We&apos;ll show you
            the best amenities for your property.
          </p>
        </div>

        {/* Tier Cards */}
        <div className="mt-10 space-y-4">
          {tiers.map((tier) => {
            const info = TIER_INFO[tier];
            const amenities = AMENITY_MATRIX[propertyType][tier];
            const isSelected = selectedTier === tier;
            const isExpanded = expandedTier === tier;

            return (
              <div
                key={tier}
                className={cn(
                  'overflow-hidden rounded-2xl border-2 transition',
                  isSelected
                    ? 'border-green-500 bg-green-50 ring-2 ring-green-500/20'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                )}
              >
                <button
                  onClick={() => setSelectedTier(tier)}
                  className="w-full p-6 text-left"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {info.label}
                        </h3>
                        {tier === 'competitive' && (
                          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-gray-600">
                        {info.subtitle}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        <span className="text-lg font-semibold text-gray-900">
                          {info.investmentRange}
                        </span>
                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                          {info.roiContext}
                        </span>
                      </div>
                    </div>
                    <div
                      className={cn(
                        'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 transition',
                        isSelected
                          ? 'border-green-500 bg-green-500'
                          : 'border-gray-300'
                      )}
                    >
                      {isSelected && (
                        <svg
                          className="h-4 w-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Amenity Preview */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {amenities.slice(0, 3).map((amenity) => (
                      <span
                        key={amenity.id}
                        className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                      >
                        {amenity.name}
                      </span>
                    ))}
                    {amenities.length > 3 && (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-500">
                        +{amenities.length - 3} more
                      </span>
                    )}
                  </div>
                </button>

                {/* Expand/Collapse Button */}
                <div className="border-t border-gray-100 px-6 py-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedTier(isExpanded ? null : tier);
                    }}
                    className="flex w-full items-center justify-center gap-1 text-sm text-gray-500 hover:text-gray-700"
                  >
                    {isExpanded ? 'Hide details' : 'View all amenities'}
                    <svg
                      className={cn(
                        'h-4 w-4 transition',
                        isExpanded ? 'rotate-180' : ''
                      )}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50 p-6">
                    <h4 className="font-medium text-gray-900">
                      Included Amenities
                    </h4>
                    <div className="mt-4 space-y-3">
                      {amenities.map((amenity) => (
                        <div
                          key={amenity.id}
                          className="flex items-start gap-3 rounded-lg bg-white p-3"
                        >
                          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                            ✓
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">
                              {amenity.name}
                            </p>
                            <p className="mt-0.5 text-sm text-gray-600">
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
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Continue Button */}
        <div className="mt-10">
          <button
            onClick={handleContinue}
            disabled={!selectedTier}
            className="w-full rounded-xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
          >
            <span className="flex items-center justify-center gap-2">
              Generate My Design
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
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}

export default function AmenityTierPage() {
  return (
    <Suspense
      fallback={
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
      }
    >
      <AmenityTierContent />
    </Suspense>
  );
}
