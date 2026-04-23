'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  useEffect(() => setIsMounted(true), []);

  const taglineWords = "Where Every Box Tells a Story".split(' ');

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-kraft-50 via-champagne-100 to-kraft-50 dark:from-charcoal-800 dark:via-charcoal-900 dark:to-charcoal-800" />
        {/* Geometric grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-kraft-600 dark:text-kraft-400" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-radial from-kraft-400/10 via-transparent to-transparent dark:from-amber-glow/5 blur-3xl" />
      </motion.div>

      {/* Main content */}
      <motion.div style={{ y: textY, opacity, scale }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Precision marks */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-30">
          <div className="w-8 h-[1px] bg-kraft-400 dark:bg-amber-glow" />
          <div className="w-1.5 h-1.5 rounded-full border border-kraft-400 dark:border-amber-glow" />
          <div className="w-8 h-[1px] bg-kraft-400 dark:bg-amber-glow" />
        </div>

        {/* Overline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-sans text-xs tracking-[0.3em] uppercase text-kraft-500 dark:text-kraft-300 mb-8"
        >
          Premium Packaging Solutions
        </motion.p>

        {/* Title — Elegant split design instead of one bold block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.9, ease: 'easeOut' }}
          className="mb-4"
        >
          {/* "SVK" as a refined monogram */}
          <h1 className="font-serif leading-none">
            <span className="block text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] font-light tracking-[0.15em] text-charcoal-800 dark:text-kraft-100">
              SVK
            </span>
            {/* Decorative divider line */}
            <span className="flex items-center justify-center gap-4 my-3 md:my-5">
              <span className="w-12 md:w-20 h-[1px] bg-gradient-to-r from-transparent to-kraft-400 dark:to-amber-glow" />
              <span className="w-2 h-2 rotate-45 border border-kraft-400 dark:border-amber-glow" />
              <span className="w-12 md:w-20 h-[1px] bg-gradient-to-l from-transparent to-kraft-400 dark:to-amber-glow" />
            </span>
            {/* "Packaging" in elegant lighter weight */}
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.25em] uppercase text-kraft-500 dark:text-kraft-300">
              Packaging
            </span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mb-10 mt-8">
          {taglineWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isMounted ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }}
              className="font-sans text-lg md:text-xl lg:text-2xl text-kraft-500 dark:text-kraft-300 font-light italic"
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="font-sans text-base md:text-lg text-charcoal-400 dark:text-charcoal-300 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Crafting premium cardboard packaging that protects your products and elevates your brand. 
          Sustainable materials, precision engineering, artisan craftsmanship.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/products" className="btn-stamp btn-stamp-primary !rounded-full !px-10">
            Explore Products
          </Link>
          <Link href="/contact" className="btn-stamp btn-stamp-outline !rounded-full !px-10">
            Request a Quote
          </Link>
        </motion.div>

        {/* 3D Box illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isMounted ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.0, duration: 1.2, ease: 'easeOut' }}
          className="mt-16 md:mt-20 flex justify-center"
        >
          <div className="relative" style={{ perspective: '800px' }}>
            <HeroBox3D scrollProgress={scrollYProgress} />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isMounted ? { opacity: 1 } : {}}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-sans text-kraft-400 dark:text-kraft-500 tracking-wider uppercase">Scroll to explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <svg className="w-5 h-5 text-kraft-400 dark:text-kraft-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── CSS 3D Box Component ─── */
function HeroBox3D({ scrollProgress }: { scrollProgress: any }) {
  const rotateX = useTransform(scrollProgress, [0, 0.5], [15, 35]);
  const rotateY = useTransform(scrollProgress, [0, 0.5], [-25, -45]);
  const flapAngle = useTransform(scrollProgress, [0, 0.3], [0, -120]);

  return (
    <motion.div
      style={{ rotateX, rotateY }}
      className="relative w-48 h-48 md:w-64 md:h-64"
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-kraft-300 to-kraft-400 dark:from-kraft-600 dark:to-kraft-700 border border-kraft-500/30 flex items-center justify-center"
          style={{ transform: 'translateZ(96px)', backfaceVisibility: 'hidden' }}>
          <span className="font-serif text-2xl md:text-3xl font-light tracking-[0.1em] text-kraft-800/30 dark:text-kraft-200/20">SVK</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-kraft-400 to-kraft-500 dark:from-kraft-700 dark:to-kraft-800 border border-kraft-500/30"
          style={{ transform: 'rotateY(90deg) translateZ(96px)', backfaceVisibility: 'hidden' }} />
        <div className="absolute inset-0 bg-gradient-to-br from-kraft-200 to-kraft-300 dark:from-kraft-500 dark:to-kraft-600 border border-kraft-500/30"
          style={{ transform: 'rotateX(90deg) translateZ(96px)', backfaceVisibility: 'hidden' }} />
        <motion.div
          style={{ rotateX: flapAngle, transformOrigin: 'top center' }}
          className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-kraft-200 to-kraft-300 dark:from-kraft-500 dark:to-kraft-600 border border-kraft-500/30"
        >
          <div className="absolute bottom-0 left-2 right-2 h-[1px] border-b border-dashed border-kraft-500/40" />
        </motion.div>
      </div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-charcoal-800/10 dark:bg-black/20 rounded-full blur-xl" />
    </motion.div>
  );
}
