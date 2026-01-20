'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PROPERTY_TYPES } from '@/lib/amenities';
import type { PropertyType } from '@/lib/types';
import { cn } from '@/lib/cn';

function PropertyTypeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedType, setSelectedType] = useState<PropertyType | null>(null);

  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const address = searchParams.get('address');
  const zoom = searchParams.get('zoom') || '19';

  // Redirect if missing params
  useEffect(() => {
    if (!lat || !lng || !address) {
      router.push('/address');
    }
  }, [lat, lng, address, router]);

  if (!lat || !lng || !address) {
    return null;
  }

  const handleContinue = () => {
    if (!selectedType) return;

    const params = new URLSearchParams({
      lat,
      lng,
      address,
      zoom,
      type: selectedType,
    });
    router.push(`/amenity-tier?${params.toString()}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Progress Bar */}
      <div className="mx-auto max-w-3xl px-4 pt-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-green-600">Step 3 of 5</span>
          <Link
            href={`/confirm?lat=${lat}&lng=${lng}&address=${encodeURIComponent(address)}`}
            className="text-gray-500 transition hover:text-gray-700"
          >
            ← Back
          </Link>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-green-600 transition-all duration-500"
            style={{ width: '60%' }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What type of property is this?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
            We&apos;ll recommend amenities that work best for your property type
            and location.
          </p>
        </div>

        {/* Property Type Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PROPERTY_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={cn(
                'flex flex-col items-center rounded-2xl border-2 p-6 text-center transition',
                selectedType === type.id
                  ? 'border-green-500 bg-green-50 ring-2 ring-green-500/20'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              )}
            >
              <span className="text-5xl">{type.icon}</span>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                {type.label}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{type.description}</p>
              {selectedType === type.id && (
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-green-600">
                  <svg
                    className="h-4 w-4"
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
                  Selected
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Continue Button */}
        <div className="mt-10">
          <button
            onClick={handleContinue}
            disabled={!selectedType}
            className="w-full rounded-xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
          >
            <span className="flex items-center justify-center gap-2">
              Continue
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </button>
        </div>

        {/* Help Text */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Not sure? Choose the option that best describes your property&apos;s
          surroundings.
        </p>
      </div>
    </main>
  );
}

export default function PropertyTypePage() {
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
      <PropertyTypeContent />
    </Suspense>
  );
}
