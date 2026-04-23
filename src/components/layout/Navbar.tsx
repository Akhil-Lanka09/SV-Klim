'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDarkMode } from '@/components/providers/DarkModeProvider';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { isDark, toggle } = useDarkMode();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-kraft-50/80 dark:bg-charcoal-800/80 backdrop-blur-xl shadow-lg shadow-kraft-400/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <svg viewBox="0 0 40 40" className="w-10 h-10">
                <path d="M20 2 L38 12 L38 28 L20 38 L2 28 L2 12 Z" fill="none" stroke="currentColor" strokeWidth="2" className="text-kraft-400 dark:text-amber-glow" />
                <path d="M20 2 L20 20 M2 12 L20 20 M38 12 L20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-kraft-500 dark:text-amber-warm" opacity="0.6" />
                <text x="20" y="32" textAnchor="middle" className="fill-kraft-600 dark:fill-amber-glow font-serif text-[8px] font-bold">SVK</text>
              </svg>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 tracking-tight group-hover:text-kraft-500 dark:group-hover:text-amber-glow transition-colors">SVK Packaging</span>
                <span className="text-[10px] font-sans text-kraft-500 dark:text-kraft-300 tracking-[0.2em] uppercase -mt-0.5">Where Every Box Tells a Story</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className={`relative px-4 py-2 font-sans text-sm font-medium transition-colors group hover-magnetic ${
                    pathname === link.href
                      ? 'text-kraft-600 dark:text-amber-glow'
                      : 'text-charcoal-600 dark:text-kraft-200 hover:text-charcoal-900 dark:hover:text-kraft-50'
                  }`}>
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-kraft-400 dark:bg-amber-glow transition-all duration-300 rounded-full ${
                    pathname === link.href ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                  }`} />
                </Link>
              ))}
              <Link href="/contact" className="btn-stamp btn-stamp-primary ml-4 !px-6 !py-2.5 !text-sm !rounded-full">Get Quote</Link>
              <button onClick={toggle} className="ml-3 p-2.5 rounded-full hover:bg-kraft-200/50 dark:hover:bg-charcoal-600/50 transition-all" aria-label="Toggle dark mode">
                <motion.div animate={{ rotate: isDark ? 180 : 0 }} transition={{ duration: 0.5 }}>
                  {isDark ? (
                    <svg className="w-5 h-5 text-amber-glow" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" /></svg>
                  ) : (
                    <svg className="w-5 h-5 text-charcoal-600" fill="currentColor" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" /></svg>
                  )}
                </motion.div>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-3 lg:hidden">
              <button onClick={toggle} className="p-2 rounded-full hover:bg-kraft-200/50 dark:hover:bg-charcoal-600/50" aria-label="Toggle dark mode">
                {isDark ? (
                  <svg className="w-5 h-5 text-amber-glow" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" /></svg>
                ) : (
                  <svg className="w-5 h-5 text-charcoal-600" fill="currentColor" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" /></svg>
                )}
              </button>
              <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="relative w-10 h-10 flex items-center justify-center" aria-label="Toggle menu">
                <div className="relative w-6 h-5">
                  <span className={`absolute left-0 w-full h-0.5 bg-charcoal-800 dark:bg-kraft-100 transition-all duration-300 ${isMobileOpen ? 'top-2 rotate-45' : 'top-0'}`} />
                  <span className={`absolute left-0 top-2 w-full h-0.5 bg-charcoal-800 dark:bg-kraft-100 transition-all duration-300 ${isMobileOpen ? 'opacity-0' : ''}`} />
                  <span className={`absolute left-0 w-full h-0.5 bg-charcoal-800 dark:bg-kraft-100 transition-all duration-300 ${isMobileOpen ? 'top-2 -rotate-45' : 'top-4'}`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99] bg-kraft-50/95 dark:bg-charcoal-800/95 backdrop-blur-2xl lg:hidden">
            <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
              {navLinks.map((link, i) => (
                <motion.div key={link.href}
                  initial={{ opacity: 0, y: 30, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  style={{ transformOrigin: 'top center' }}>
                  <Link href={link.href}
                    className={`font-serif text-4xl font-bold transition-colors ${
                      pathname === link.href
                        ? 'text-kraft-500 dark:text-amber-glow'
                        : 'text-charcoal-800 dark:text-kraft-100 hover:text-kraft-500 dark:hover:text-amber-glow'
                    }`}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Link href="/contact" className="btn-stamp btn-stamp-primary mt-4 !text-xl">
                  Get a Quote
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
