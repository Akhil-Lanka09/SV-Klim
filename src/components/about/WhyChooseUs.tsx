'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';

const reasons = [
  {
    icon: '🏭',
    title: 'State-of-the-Art Facility',
    desc: 'Our 25,000 sq ft manufacturing unit is equipped with automated corrugating, die-cutting, and printing lines capable of producing 50,000+ boxes daily.',
  },
  {
    icon: '⏱️',
    title: '48-Hour Turnaround',
    desc: 'Standard orders ship within 48 hours. Custom orders with full-color printing in 5-7 business days. We respect your deadlines.',
  },
  {
    icon: '🔬',
    title: 'Quality Assurance',
    desc: 'Every batch undergoes Burst Strength, Edge Crush, and Compression tests. ISO 9001:2015 certified processes ensure zero-defect delivery.',
  },
  {
    icon: '💰',
    title: 'Competitive Pricing',
    desc: 'Direct-from-manufacturer pricing with no middlemen. Volume discounts starting at 500 units. Transparent quotations with no hidden costs.',
  },
  {
    icon: '🎨',
    title: 'Custom Branding',
    desc: 'Full-color flexographic and digital printing with Pantone color matching. Turn your packaging into a marketing asset.',
  },
  {
    icon: '🌱',
    title: 'Eco-Certified',
    desc: 'FSC-certified raw materials, water-based inks, and 85% recycled content. Your brand stays green without compromising quality.',
  },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">Why SVK</p>
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle mx-auto mt-4">
            Six reasons why 500+ brands trust SVK Packaging for their most important product.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
              className="glass-card p-7 group hover:shadow-kraft-lg transition-all duration-500"
            >
              <span className="text-3xl mb-4 block">{reason.icon}</span>
              <h3 className="font-serif text-lg font-bold text-charcoal-800 dark:text-kraft-100 mb-3 group-hover:text-kraft-500 dark:group-hover:text-amber-glow transition-colors">
                {reason.title}
              </h3>
              <p className="font-sans text-sm text-charcoal-400 dark:text-charcoal-300 leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <Link href="/contact" className="btn-stamp btn-stamp-primary !rounded-full !px-10">
            Start Your Project →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
