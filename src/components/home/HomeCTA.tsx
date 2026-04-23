'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';

export default function HomeCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="section-padding relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center relative overflow-hidden rounded-2xl bg-gradient-to-br from-kraft-400 via-kraft-500 to-kraft-600 dark:from-charcoal-700 dark:via-charcoal-800 dark:to-charcoal-900 p-12 md:p-16 lg:p-20"
      >
        {/* Grain overlay */}
        <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-10" />

        {/* Decorative elements */}
        <div className="absolute top-6 left-6 w-16 h-16 border border-white/10 rounded-sm rotate-12" />
        <div className="absolute bottom-6 right-6 w-20 h-20 border border-white/10 rounded-sm -rotate-6" />

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-4 block">Ready to get started?</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Let&apos;s Craft Your<br />Perfect Packaging
            </h2>
            <p className="font-sans text-base md:text-lg text-white/70 max-w-xl mx-auto mb-10 leading-relaxed">
              Whether you need 100 boxes or 100,000 — we deliver the same premium quality, on time, every time. Get a custom quote in 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-stamp !bg-white !text-kraft-800 hover:!bg-kraft-100 !rounded-full !px-10 !shadow-xl">
                Get a Free Quote
              </Link>
              <Link href="/about" className="btn-stamp !border-2 !border-white/40 !text-white hover:!bg-white/10 !rounded-full !px-10 !bg-transparent">
                Learn About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
