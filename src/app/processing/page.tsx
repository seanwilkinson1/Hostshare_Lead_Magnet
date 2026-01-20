'use client';

import { useState, useEffect, Suspense, useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PageSpinner } from '@/components/ui';
import type { PropertyType, AmenityTier, ProcessingStatus } from '@/lib/types';

const FACTS = [
  { emoji: '🛁', text: 'Hot tubs increase booking rates by 32%' },
  { emoji: '🔥', text: 'Properties with fire pits see a 25% revenue boost' },
  {
    emoji: '🎾',
    text: 'Pickleball courts add up to $58,970 in annual revenue',
  },
  {
    emoji: '🏊',
    text: 'Pools can increase nightly rates by 50% or more',
  },
  {
    emoji: '🌴',
    text: 'Outdoor spaces are the #1 most-searched amenity',
  },
  {
    emoji: '✨',
    text: 'Properties with premium amenities book 40% faster',
  },
];

const STAGES = {
  analyzing: { label: 'Analyzing your property...', progress: 20 },
  designing: { label: 'Creating site plan layout...', progress: 45 },
  adding_amenities: { label: 'Adding amenities...', progress: 70 },
  finalizing: { label: 'Finalizing your design...', progress: 90 },
  complete: { label: 'Design complete!', progress: 100 },
  error: { label: 'Something went wrong', progress: 0 },
};

function ProcessingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<ProcessingStatus>({
    stage: 'analyzing',
    progress: 0,
  });
  const [currentFact, setCurrentFact] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const hasStarted = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const address = searchParams.get('address');
  const zoom = searchParams.get('zoom') || '19';
  const propertyType = searchParams.get('type') as PropertyType;
  const amenityTier = searchParams.get('tier') as AmenityTier;

  // Rotate facts every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFact((prev) => (prev + 1) % FACTS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const startGeneration = useCallback(async () => {
    if (!lat || !lng || !address || !propertyType || !amenityTier) {
      router.push('/address');
      return;
    }

    // Cancel any previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new AbortController for this request
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lat: parseFloat(lat),
          lng: parseFloat(lng),
          address,
          zoom: parseInt(zoom),
          propertyType,
          amenityTier,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to start generation');
      }

      // Use SSE to track progress with proper buffer handling
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      let buffer = '';

      while (true) {
        // Check if aborted
        if (controller.signal.aborted) {
          reader.cancel();
          break;
        }

        const { done, value } = await reader.read();
        if (done) break;

        // Append new data to buffer
        buffer += decoder.decode(value, { stream: true });

        // Process complete messages (separated by double newlines)
        const messages = buffer.split('\n\n');
        // Keep the last potentially incomplete message in the buffer
        buffer = messages.pop() || '';

        for (const message of messages) {
          const lines = message.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6)) as ProcessingStatus;
                setStatus(data);

                if (data.stage === 'complete' && data.resultId) {
                  // Navigate to gate page with result ID
                  const params = new URLSearchParams({
                    lat,
                    lng,
                    address,
                    type: propertyType,
                    tier: amenityTier,
                    sessionId: data.resultId,
                  });
                  router.push(`/gate?${params.toString()}`);
                  return;
                }

                if (data.stage === 'error') {
                  setError(data.error || 'An error occurred');
                  return;
                }
              } catch {
                // Skip malformed JSON (shouldn't happen with buffer handling)
                console.warn('Failed to parse SSE message:', line);
              }
            }
          }
        }
      }
    } catch (err) {
      // Don't show error if request was aborted
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  }, [lat, lng, address, zoom, propertyType, amenityTier, router]);

  // Start generation on mount, cleanup on unmount
  useEffect(() => {
    if (!lat || !lng || !address || !propertyType || !amenityTier) {
      router.push('/address');
      return;
    }

    if (!hasStarted.current) {
      hasStarted.current = true;
      startGeneration();
    }

    // Cleanup: abort any pending request when component unmounts
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [lat, lng, address, propertyType, amenityTier, router, startGeneration]);

  const stageInfo = STAGES[status.stage];
  const fact = FACTS[currentFact];

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-green-50 to-white p-4">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <svg
              className="h-8 w-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h1 className="mt-6 text-2xl font-bold text-gray-900">
            Something went wrong
          </h1>
          <p className="mt-2 text-gray-600">{error}</p>
          <button
            onClick={() => {
              setError(null);
              hasStarted.current = false;
              startGeneration();
            }}
            className="mt-6 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-green-50 to-white p-4">
      <div className="w-full max-w-md text-center">
        {/* Animated Icon */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-25" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-10 w-10 animate-pulse text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Status */}
        <h1 className="mt-8 text-2xl font-bold text-gray-900">
          {stageInfo.label}
        </h1>
        <p className="mt-2 text-gray-600">This usually takes 30-60 seconds</p>

        {/* Progress Bar */}
        <div className="mt-8">
          <div className="h-3 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-500"
              style={{ width: `${stageInfo.progress}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-gray-500">
            {stageInfo.progress}% complete
          </p>
        </div>

        {/* Rotating Facts */}
        <div className="mt-12 rounded-xl border border-green-200 bg-green-50 p-6">
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl">{fact.emoji}</span>
            <p className="text-left text-gray-700">{fact.text}</p>
          </div>
        </div>

        {/* Address Preview */}
        <div className="mt-8 rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-600">
            Designing for:{' '}
            <span className="font-medium text-gray-900">{address}</span>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function ProcessingPage() {
  return (
    <Suspense fallback={<PageSpinner />}>
      <ProcessingContent />
    </Suspense>
  );
}
