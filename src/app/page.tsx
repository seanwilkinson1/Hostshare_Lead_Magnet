import Link from 'next/link';
import { FullHeader } from '@/components/ui';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <FullHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-medium text-brand-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500"></span>
              </span>
              Free Design Tool
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              See Your Property{' '}
              <span className="highlight-box">Transformed</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
              Get a professional architectural site plan showing your property
              with revenue-boosting outdoor amenities. Hot tubs, fire pits,
              pools, and more — designed for your exact property in minutes.
            </p>

            {/* CTA */}
            <div className="mt-10">
              <Link
                href="/address"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-brand-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              >
                Enter Your Property Address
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
              </Link>
            </div>

            {/* Social Proof */}
            <p className="mt-6 text-sm text-gray-500">
              <span className="font-semibold text-gray-700">2,847</span> property
              owners have used this tool
            </p>
          </div>

          {/* Example Site Plan Image Placeholder */}
          <div className="mt-16 flex justify-center">
            <div className="relative">
              <div className="h-80 w-full max-w-2xl overflow-hidden rounded-2xl bg-gray-100 shadow-2xl sm:h-96">
                {/* Placeholder for example site plan */}
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                  <div className="text-center">
                    <div className="text-6xl">🏡</div>
                    <p className="mt-4 text-sm text-gray-500">
                      Example Site Plan Preview
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -right-4 top-4 rounded-lg bg-white p-3 shadow-lg sm:-right-8">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🔥</span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-900">
                      Fire Pit
                    </p>
                    <p className="text-xs text-brand-600">+25% revenue</p>
                  </div>
                </div>
              </div>
              <div className="absolute -left-4 bottom-8 rounded-lg bg-white p-3 shadow-lg sm:-left-8">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🛁</span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-900">
                      Hot Tub
                    </p>
                    <p className="text-xs text-brand-600">+32% RevPAR</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Upgrade Your Outdoor Space?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              The right amenities can dramatically increase your rental income
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-2xl">
                🛁
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                Hot Tubs
              </h3>
              <p className="mt-2 text-gray-600">
                Properties with hot tubs see a{' '}
                <span className="font-semibold text-brand-600">
                  32% increase in RevPAR
                </span>
                . The most requested amenity by guests.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                🔥
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                Fire Pits
              </h3>
              <p className="mt-2 text-gray-600">
                A simple fire pit provides a{' '}
                <span className="font-semibold text-brand-600">
                  25% revenue boost
                </span>
                . Perfect for evening gatherings and memorable experiences.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                🎾
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                Pickleball Courts
              </h3>
              <p className="mt-2 text-gray-600">
                Add up to{' '}
                <span className="font-semibold text-brand-600">
                  $58,970 in annual revenue
                </span>
                . The fastest-growing sport amenity for rentals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Get your custom site plan in three simple steps
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {/* Step 1 */}
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                Enter Your Address
              </h3>
              <p className="mt-2 text-gray-600">
                We&apos;ll pull an aerial view of your property from Google Maps
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                Choose Your Style
              </h3>
              <p className="mt-2 text-gray-600">
                Select your property type and desired amenity level
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                Get Your Design
              </h3>
              <p className="mt-2 text-gray-600">
                Receive a professional architectural site plan with ROI data
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Link
              href="/address"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-brand-700"
            >
              Start Your Free Design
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
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Hostshare. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
