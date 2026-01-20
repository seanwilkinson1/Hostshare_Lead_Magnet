'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

function ConfirmContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [zoom, setZoom] = useState(19);

  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const address = searchParams.get('address');

  // Redirect if missing params
  useEffect(() => {
    if (!lat || !lng || !address) {
      router.push('/address');
    }
  }, [lat, lng, address, router]);

  if (!lat || !lng || !address) {
    return null;
  }

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const satelliteUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=${zoom}&size=800x800&scale=2&maptype=satellite&key=${apiKey}`;

  const handleConfirm = () => {
    const params = new URLSearchParams({
      lat,
      lng,
      address,
      zoom: zoom.toString(),
    });
    router.push(`/property-type?${params.toString()}`);
  };

  const handleZoomIn = () => {
    if (zoom < 21) setZoom(zoom + 1);
  };

  const handleZoomOut = () => {
    if (zoom > 17) setZoom(zoom - 1);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Progress Bar */}
      <div className="mx-auto max-w-3xl px-4 pt-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-green-600">Step 2 of 5</span>
          <Link
            href={`/address`}
            className="text-gray-500 transition hover:text-gray-700"
          >
            ← Change Address
          </Link>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-green-600 transition-all duration-500"
            style={{ width: '40%' }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Is this your property?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
            Make sure your entire property is visible. You can zoom in or out
            to adjust.
          </p>
        </div>

        {/* Satellite Image */}
        <div className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-xl">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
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
            )}
            <Image
              src={satelliteUrl}
              alt="Satellite view of property"
              width={800}
              height={800}
              className="aspect-square w-full object-cover"
              onLoad={() => setIsLoading(false)}
              unoptimized
            />

            {/* Zoom Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 21}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg transition hover:bg-gray-50 disabled:opacity-50"
              >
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
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </button>
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 17}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg transition hover:bg-gray-50 disabled:opacity-50"
              >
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
                    d="M20 12H4"
                  />
                </svg>
              </button>
            </div>

            {/* Center Marker */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-4 w-4 rounded-full border-4 border-white bg-green-500 shadow-lg" />
            </div>
          </div>

          {/* Address Display */}
          <div className="mt-4 rounded-lg bg-gray-50 p-4">
            <p className="text-center text-sm text-gray-600">
              <span className="font-medium text-gray-900">{address}</span>
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button
            onClick={handleConfirm}
            className="flex-1 rounded-xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            <span className="flex items-center justify-center gap-2">
              Yes, This is My Property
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
            </span>
          </button>
          <Link
            href="/address"
            className="flex-1 rounded-xl border-2 border-gray-300 bg-white py-4 text-center text-lg font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
          >
            No, Try Different Address
          </Link>
        </div>

        {/* Tips */}
        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex gap-3">
            <span className="text-xl">💡</span>
            <div>
              <p className="font-medium text-amber-800">Tips for best results</p>
              <ul className="mt-2 space-y-1 text-sm text-amber-700">
                <li>• Make sure your entire property is visible</li>
                <li>• Include your backyard and any outdoor spaces</li>
                <li>• Zoom out if you have a large lot</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ConfirmPage() {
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
      <ConfirmContent />
    </Suspense>
  );
}
