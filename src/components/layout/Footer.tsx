'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const footerLinks = {
  products: [
    { label: 'Shipping Boxes', href: '/products' },
    { label: 'Food Packaging', href: '/products' },
    { label: 'Bottle Carriers', href: '/products' },
    { label: 'Kraft Boxes', href: '/products' },
    { label: 'Bubble Wrap', href: '/products' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Process', href: '/' },
    { label: 'Sustainability', href: '/about' },
    { label: 'Careers', href: '/contact' },
  ],
  support: [
    { label: 'Get a Quote', href: '/contact' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQs', href: '/contact' },
    { label: 'Shipping Policy', href: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-kraft-900 dark:bg-charcoal-900 text-kraft-200 overflow-hidden">
      {/* Kraft texture overlay */}
      <div className="absolute inset-0 opacity-5 bg-[url('/textures/kraft.svg')] bg-repeat" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <svg viewBox="0 0 40 40" className="w-10 h-10">
                <path d="M20 2 L38 12 L38 28 L20 38 L2 28 L2 12 Z" fill="none" stroke="#C4A77D" strokeWidth="2" />
                <path d="M20 2 L20 20 M2 12 L20 20 M38 12 L20 20" fill="none" stroke="#C4A77D" strokeWidth="1.5" opacity="0.6" />
                <text x="20" y="32" textAnchor="middle" fill="#C4A77D" className="font-serif text-[8px] font-bold">SVK</text>
              </svg>
              <span className="font-serif text-xl font-bold text-kraft-100">SVK Packaging</span>
            </div>
            <p className="text-kraft-300 text-sm leading-relaxed mb-6 font-sans">
              Where Every Box Tells a Story. Crafting premium packaging solutions with sustainability at heart since day one.
            </p>
            {/* Barcode decoration */}
            <div className="barcode-decoration h-8">
              {Array.from({ length: 30 }).map((_, i) => (
                <span key={i} style={{ height: `${Math.random() * 24 + 8}px` }} />
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-kraft-100 mb-5">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-kraft-300 hover:text-kraft-400 transition-colors duration-300 font-sans">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-kraft-100 mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-kraft-300 hover:text-kraft-400 transition-colors duration-300 font-sans">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-kraft-100 mb-5">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-kraft-300 hover:text-kraft-400 transition-colors duration-300 font-sans">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-4">
              {/* Social Icons */}
              {['M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z',
                'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
                'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z'].map((d, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-kraft-800 flex items-center justify-center hover:bg-kraft-700 transition-colors duration-300">
                  <svg className="w-4 h-4 text-kraft-300" fill="currentColor" viewBox="0 0 24 24"><path d={d} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-kraft-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-kraft-400 font-sans">© {new Date().getFullYear()} SVK Packaging. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs text-kraft-400">
            <span className="w-2 h-2 rounded-full bg-forest-600 animate-pulse" />
            <span>100% Recyclable Materials</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
