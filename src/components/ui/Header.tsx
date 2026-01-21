import Link from 'next/link';
import { Logo } from './Logo';

export function WizardHeader() {
  return (
    <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-4">
        <Logo size="sm" />
      </div>
    </header>
  );
}

export function FullHeader() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
        <Link
          href="/"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Create New Design
        </Link>
      </div>
    </header>
  );
}
