'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { APIProvider } from '@vis.gl/react-google-maps';
import Link from 'next/link';
import { AddressAutocomplete } from '@/components/AddressAutocomplete';
import type { PropertyLocation } from '@/lib/types';

export default function AddressPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedLocation, setSelectedLocation] =
    useState<PropertyLocation | null>(null);

  const handlePlaceSelect = (location: PropertyLocation) => {
    setSelectedLocation(location);
  };

  const handleContinue = () => {
    if (!selectedLocation) return;

    setIsSubmitting(true);

    // Navigate to confirm page with location data
    const params = new URLSearchParams({
      lat: selectedLocation.lat.toString(),
      lng: selectedLocation.lng.toString(),
      address: selectedLocation.address,
    });

    router.push(`/confirm?${params.toString()}`);
  };

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <main className="flex min-h-screen items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600">
            Configuration Error
          </h1>
          <p className="mt-2 text-gray-600">
            Google Maps API key is not configured. Please add
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your environment variables.
          </p>
        </div>
      </main>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        {/* Progress Bar */}
        <div className="mx-auto max-w-3xl px-4 pt-8">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-green-600">Step 1 of 5</span>
            <Link
              href="/"
              className="text-gray-500 transition hover:text-gray-700"
            >
              ← Back to Home
            </Link>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-green-600 transition-all duration-500"
              style={{ width: '20%' }}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Where is your property located?
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
              Enter your property address and we&apos;ll pull an aerial view
              from Google Maps to create your custom design.
            </p>
          </div>

          {/* Address Input */}
          <div className="mt-10">
            <AddressAutocomplete
              onPlaceSelect={handlePlaceSelect}
              disabled={isSubmitting}
            />

            {/* Selected Address Preview */}
            {selectedLocation && (
              <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {selectedLocation.address}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Coordinates: {selectedLocation.lat.toFixed(6)},{' '}
                      {selectedLocation.lng.toFixed(6)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Continue Button */}
            <div className="mt-8">
              <button
                onClick={handleContinue}
                disabled={!selectedLocation || isSubmitting}
                className="w-full rounded-xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="h-5 w-5 animate-spin"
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
                    Loading...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    View Aerial Photo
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
                )}
              </button>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-12 rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="font-semibold text-gray-900">
              Why do we need your address?
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <svg
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500"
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
                We pull a satellite view of your actual property
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500"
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
                Our AI designs amenities based on your property layout
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500"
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
                Your information is never shared or sold
              </li>
            </ul>
          </div>
        </div>
      </main>
    </APIProvider>
  );
}
