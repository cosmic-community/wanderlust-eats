import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl" aria-hidden="true">🍜</span>
            <span className="font-bold text-gray-900">Wanderlust Eats</span>
          </div>

          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">
              Home
            </Link>
            <Link href="/categories/street-food" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">
              Street Food
            </Link>
            <Link href="/categories/regional-cuisine" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">
              Regional Cuisine
            </Link>
            <Link href="/categories/food-markets" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">
              Food Markets
            </Link>
          </nav>
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          © {currentYear} Wanderlust Eats. All rights reserved.
        </div>
      </div>
    </footer>
  );
}