'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import type { PropertyType, AmenityTier } from '@/lib/types';

function GateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    phone: '',
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadTime] = useState(Date.now());

  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const address = searchParams.get('address');
  const propertyType = searchParams.get('type') as PropertyType;
  const amenityTier = searchParams.get('tier') as AmenityTier;
  const sessionId = searchParams.get('sessionId');

  // Redirect if missing params
  useEffect(() => {
    if (!lat || !lng || !address || !propertyType || !amenityTier || !sessionId) {
      router.push('/address');
    }
  }, [lat, lng, address, propertyType, amenityTier, sessionId, router]);

  if (!lat || !lng || !address || !propertyType || !amenityTier || !sessionId) {
    return null;
  }

  const satelliteUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=19&size=400x400&scale=2&maptype=satellite&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Bot prevention: timing check
    const elapsed = Date.now() - loadTime;
    if (elapsed < 3000) {
      // Too fast, likely a bot
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          sessionId,
          propertyAddress: address,
          propertyType,
          amenityTier,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to submit');
      }

      // Navigate to results
      router.push(`/results/${sessionId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        {/* Success Badge */}
        <div className="mb-8 text-center">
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
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Preview Section */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Reveal Your Custom Design
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Enter your email to unlock your personalized architectural site
              plan with revenue-boosting amenities.
            </p>

            {/* Blurred Preview */}
            <div className="relative mt-8 overflow-hidden rounded-2xl border-4 border-white shadow-xl">
              <div className="blur-overlay">
                <Image
                  src={satelliteUrl}
                  alt="Design preview"
                  width={400}
                  height={400}
                  className="aspect-square w-full object-cover"
                  unoptimized
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <div className="rounded-xl bg-white/90 px-6 py-4 text-center backdrop-blur">
                  <p className="font-semibold text-gray-900">
                    Enter your email to reveal
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    Your design is waiting!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    autoFocus
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                    placeholder="you@example.com"
                  />
                </div>

                {/* First Name */}
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    First name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    required
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                    placeholder="John"
                  />
                </div>

                {/* Phone (Optional) */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Phone number{' '}
                    <span className="text-gray-400">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                    placeholder="(555) 123-4567"
                  />
                </div>

                {/* Honeypot - hidden from humans */}
                <input
                  type="text"
                  name="website"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Marketing Consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formData.marketingConsent}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        marketingConsent: e.target.checked,
                      })
                    }
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600">
                    I agree to receive helpful tips and offers from Hostshare.
                    You can unsubscribe at any time.
                  </label>
                </div>

                {/* Error */}
                {error && (
                  <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300"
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
                      Unlocking...
                    </span>
                  ) : (
                    'Reveal My Design'
                  )}
                </button>

                {/* Trust indicators */}
                <div className="flex items-center justify-center gap-4 pt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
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
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    Secure & private
                  </span>
                  <span>•</span>
                  <span>No spam, ever</span>
                </div>
              </form>
            </div>

            {/* Social Proof */}
            <div className="mt-6 text-center text-sm text-gray-500">
              Join <span className="font-semibold text-gray-700">2,847</span>{' '}
              property owners who&apos;ve used this tool
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function GatePage() {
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
      <GateContent />
    </Suspense>
  );
}
