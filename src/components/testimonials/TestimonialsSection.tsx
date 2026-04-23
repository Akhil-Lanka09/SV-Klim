'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const testimonials = [
  { name: 'Rajesh Kumar', company: 'FreshBake India', text: 'SVK transformed our bakery packaging. The food-grade boxes with window cutouts increased our retail sales by 35%. Exceptional quality and on-time delivery every single order.', role: 'Founder' },
  { name: 'Priya Sharma', company: 'CraftBrew Co.', text: 'The bottle carriers are stunning — our craft beer brand looks premium on every shelf. SVK understood our vision and delivered packaging that truly tells our story.', role: 'Brand Manager' },
  { name: 'Amit Patel', company: 'GreenLeaf Organics', text: 'As an eco-conscious brand, SVK\'s sustainability commitment sealed the deal. 100% recyclable materials with zero compromise on structural integrity. A perfect partner.', role: 'CEO' },
  { name: 'Sneha Reddy', company: 'QuickShip Logistics', text: 'We process 50,000 shipments monthly. SVK\'s corrugated boxes have reduced our damage claims by 60%. Their bulk pricing and consistency are unmatched in the industry.', role: 'Operations Head' },
  { name: 'Vikram Singh', company: 'Artisan Collective', text: 'Our kraft boxes with custom stamping have become part of our brand identity. Customers keep the boxes! That\'s the power of SVK\'s craftsmanship.', role: 'Creative Director' },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={ref} className="section-padding relative bg-kraft-100/30 dark:bg-charcoal-900/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-kraft-500 dark:text-kraft-400 mb-4">Client Stories</p>
          <h2 className="section-title">What They Say</h2>
        </motion.div>

        {/* Testimonial Card */}
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="glass-card p-8 md:p-12 text-center relative"
            >
              {/* Quote mark */}
              <div className="absolute top-4 left-6 font-serif text-6xl text-kraft-300/50 dark:text-kraft-600/30 leading-none">&ldquo;</div>

              <p className="font-sans text-lg md:text-xl text-charcoal-600 dark:text-kraft-200 leading-relaxed mb-8 relative z-10 italic">
                {testimonials[active].text}
              </p>
              <div>
                <p className="font-serif text-lg font-bold text-charcoal-800 dark:text-kraft-100">{testimonials[active].name}</p>
                <p className="font-sans text-sm text-kraft-500 dark:text-kraft-400">
                  {testimonials[active].role} at {testimonials[active].company}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button onClick={prev} className="w-10 h-10 rounded-full bg-kraft-200 dark:bg-charcoal-700 flex items-center justify-center hover:bg-kraft-300 dark:hover:bg-charcoal-600 transition-colors" aria-label="Previous testimonial">
            <svg className="w-5 h-5 text-charcoal-600 dark:text-kraft-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-kraft-400 dark:bg-amber-glow' : 'bg-kraft-300 dark:bg-charcoal-600'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 rounded-full bg-kraft-200 dark:bg-charcoal-700 flex items-center justify-center hover:bg-kraft-300 dark:hover:bg-charcoal-600 transition-colors" aria-label="Next testimonial">
            <svg className="w-5 h-5 text-charcoal-600 dark:text-kraft-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
