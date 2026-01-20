import type { Metadata } from 'next';
import { ErrorBoundary } from '@/components/ui';
import './globals.css';

export const metadata: Metadata = {
  title: 'Exterior Design Visualizer | Hostshare',
  description:
    'See your property transformed with revenue-boosting outdoor amenities. Get a professional architectural site plan in minutes.',
  openGraph: {
    title: 'Exterior Design Visualizer | Hostshare',
    description:
      'See your property transformed with revenue-boosting outdoor amenities. Get a professional architectural site plan in minutes.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white antialiased">
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
