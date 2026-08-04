import Link from 'next/link';
import { useState } from 'react';

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Skip to content for keyboard users */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white text-blue-700 px-3 py-2 rounded">
        Skip to content
      </a>

      {/* Navigation */}
      <nav className="bg-blue-600 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            ShopHub
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1"
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <div className="w-6 h-0.5 bg-white"></div>
            <div className="w-6 h-0.5 bg-white"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="hover:text-blue-200">
              Home
            </Link>
            <Link href="/products" className="hover:text-blue-200">
              Products
            </Link>
            <Link href="/cart" className="hover:text-blue-200">
              Cart
            </Link>
            <Link href="/auth/login" className="hover:text-blue-200">
              Login
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div id="mobile-menu" className="md:hidden bg-blue-700 px-4 py-2 flex flex-col gap-2">
            <Link href="/" className="hover:text-blue-200 block py-2" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/products" className="hover:text-blue-200 block py-2" onClick={() => setIsOpen(false)}>
              Products
            </Link>
            <Link href="/cart" className="hover:text-blue-200 block py-2" onClick={() => setIsOpen(false)}>
              Cart
            </Link>
            <Link href="/auth/login" className="hover:text-blue-200 block py-2" onClick={() => setIsOpen(false)}>
              Login
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">ShopHub</h3>
            <p className="text-gray-400">Your trusted online shopping destination.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="text-gray-400 space-y-2">
              <li><Link href="/products" className="hover:text-white">Products</Link></li>
              <li><Link href="#" className="hover:text-white">About Us</Link></li>
              <li><Link href="#" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="text-gray-400 space-y-2">
              <li><Link href="#" className="hover:text-white">Help Center</Link></li>
              <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} ShopHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
