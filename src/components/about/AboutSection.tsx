'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '10M+', label: 'Boxes Manufactured', icon: '📦' },
  { value: '500+', label: 'Happy Clients', icon: '🤝' },
  { value: '15+', label: 'Years of Excellence', icon: '⭐' },
  { value: '98%', label: 'On-Time Delivery', icon: '🚛' },
];

const values = [
  { title: 'Sustainability First', desc: 'Every box we create uses FSC-certified materials and is 100% recyclable. We offset our carbon footprint and continuously reduce waste.', icon: '🌿' },
  { title: 'Precision Engineering', desc: 'Computer-aided design and automated die-cutting ensure every box meets exact specifications with tolerances under 0.5mm.', icon: '⚙️' },
  { title: 'Custom Solutions', desc: 'From concept to delivery, we work with you to create packaging that perfectly represents your brand and protects your products.', icon: '🎨' },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">Our Story</p>
          <h2 className="section-title">About SVK Packaging</h2>
          <p className="section-subtitle mx-auto mt-4">
            Born from a passion for sustainable craftsmanship, we&apos;ve spent over a decade perfecting the art of cardboard packaging.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              className="glass-card p-6 text-center group hover:shadow-kraft-lg transition-shadow duration-500"
            >
              <span className="text-3xl mb-3 block">{stat.icon}</span>
              <p className="font-serif text-3xl md:text-4xl font-bold text-kraft-500 dark:text-amber-glow mb-1">{stat.value}</p>
              <p className="font-sans text-xs text-charcoal-400 dark:text-charcoal-300 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
              className="glass-card p-8 group hover:shadow-kraft-lg transition-all duration-500"
            >
              <span className="text-4xl mb-4 block">{val.icon}</span>
              <h3 className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 mb-3 group-hover:text-kraft-500 dark:group-hover:text-amber-glow transition-colors">
                {val.title}
              </h3>
              <p className="font-sans text-sm text-charcoal-400 dark:text-charcoal-300 leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Sustainability highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 relative overflow-hidden rounded-xl bg-gradient-to-r from-forest-600 to-forest-500 dark:from-forest-700 dark:to-forest-600 p-8 md:p-12 text-white"
        >
          <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-10" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 text-6xl">🌍</div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3">Committed to the Planet</h3>
              <p className="font-sans text-sm md:text-base text-green-100 leading-relaxed max-w-2xl">
                Over 85% of our raw materials come from recycled sources. Our manufacturing process uses 40% less water than industry average, 
                and we&apos;re proud to be carbon-neutral certified since 2022. Every box tells a story of responsibility.
              </p>
            </div>
            <div className="shrink-0 text-center">
              <p className="font-serif text-4xl md:text-5xl font-bold text-green-200">85%</p>
              <p className="font-sans text-xs text-green-200 uppercase tracking-wider mt-1">Recycled Materials</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
