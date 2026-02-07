'use client';

import { useState } from 'react';
import Link from 'next/link';
import MobileNav from '@/components/MobileNav';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl" aria-hidden="true">🍜</span>
            <span className="text-lg font-bold text-gray-900 tracking-tight group-hover:text-amber-600 transition-colors">
              Wanderlust Eats
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-amber-600 transition-colors">
              Home
            </Link>
            <Link href="/categories/street-food" className="text-sm font-medium text-gray-600 hover:text-amber-600 transition-colors">
              Street Food
            </Link>
            <Link href="/categories/regional-cuisine" className="text-sm font-medium text-gray-600 hover:text-amber-600 transition-colors">
              Regional Cuisine
            </Link>
            <Link href="/categories/food-markets" className="text-sm font-medium text-gray-600 hover:text-amber-600 transition-colors">
              Food Markets
            </Link>
          </nav>

          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 -mr-2 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
            </svg>
          </button>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}