'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function FounderSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="section-padding relative bg-kraft-100/30 dark:bg-charcoal-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-kraft-500 dark:text-kraft-400 mb-4">Leadership</p>
          <h2 className="section-title">Meet Our Founder</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center"
        >
          {/* Founder Image */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-3 border-2 border-kraft-300/50 dark:border-charcoal-600/50 rounded-lg rotate-2" />
              <div className="absolute -inset-3 border-2 border-kraft-400/30 dark:border-charcoal-500/30 rounded-lg -rotate-1" />
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-lg overflow-hidden bg-gradient-to-br from-kraft-200 to-kraft-300 dark:from-charcoal-700 dark:to-charcoal-600 shadow-kraft-lg">
                {/* Placeholder — elegant initial */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-kraft-400 to-kraft-500 dark:from-amber-glow dark:to-amber-warm flex items-center justify-center mb-4 shadow-lg">
                    <span className="font-serif text-4xl font-bold text-white">S</span>
                  </div>
                  <span className="font-sans text-xs text-kraft-500 dark:text-kraft-400 tracking-wider uppercase">Founder & CEO</span>
                </div>
                {/* Grain */}
                <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-multiply" />
              </div>
            </div>
          </div>

          {/* Founder Info */}
          <div className="lg:col-span-3">
            <div className="glass-card p-8 md:p-10 relative">
              {/* Quote decoration */}
              <div className="absolute top-4 left-6 font-serif text-6xl text-kraft-300/40 dark:text-kraft-600/30 leading-none">&ldquo;</div>

              <div className="relative z-10">
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal-800 dark:text-kraft-100 mb-2">
                  Surya Venkata Krishna
                </h3>
                <p className="font-sans text-sm text-kraft-500 dark:text-kraft-400 uppercase tracking-wider mb-6">
                  Founder & Managing Director
                </p>

                <blockquote className="font-sans text-lg text-charcoal-600 dark:text-kraft-200 leading-relaxed italic mb-6">
                  &ldquo;I started SVK Packaging with a simple belief — that packaging isn&apos;t just a container, it&apos;s the first handshake between a brand and its customer. Every box we create carries that responsibility, and we treat it with the respect it deserves.&rdquo;
                </blockquote>

                <div className="space-y-4 mb-8">
                  <p className="font-sans text-charcoal-500 dark:text-kraft-300 leading-relaxed">
                    With over 15 years of experience in the packaging industry, Surya founded SVK Packaging with a vision to blend traditional craftsmanship with modern engineering. Under his leadership, SVK has grown from a small workshop to a full-scale manufacturing facility serving over 500 clients.
                  </p>
                  <p className="font-sans text-charcoal-500 dark:text-kraft-300 leading-relaxed">
                    A firm believer in sustainability, he has pioneered the adoption of FSC-certified materials and carbon-neutral manufacturing processes, making SVK a leader in eco-conscious packaging in India.
                  </p>
                </div>

                {/* Founder stats */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: '15+', label: 'Years Experience' },
                    { value: '500+', label: 'Clients Served' },
                    { value: '3', label: 'Patents Filed' },
                  ].map((stat, i) => (
                    <div key={i} className="text-center p-3 bg-kraft-100/50 dark:bg-charcoal-700/50 rounded-lg">
                      <p className="font-serif text-2xl font-bold text-kraft-500 dark:text-amber-glow">{stat.value}</p>
                      <p className="font-sans text-[10px] text-charcoal-400 dark:text-charcoal-300 uppercase tracking-wider mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
