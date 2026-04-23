'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const processSteps = [
  {
    title: 'Raw Materials',
    subtitle: 'Sustainably Sourced',
    description: 'FSC-certified wood pulp and recycled fibers, carefully selected for strength and environmental responsibility.',
    icon: '🌲',
    color: 'from-forest-600 to-forest-500',
  },
  {
    title: 'Pulping & Forming',
    subtitle: 'Precision Engineering',
    description: 'Advanced pulping technology transforms raw fiber into uniform sheets with controlled thickness and density.',
    icon: '⚙️',
    color: 'from-kraft-500 to-kraft-400',
  },
  {
    title: 'Corrugating',
    subtitle: 'Flute Architecture',
    description: 'Our corrugating machines create the signature flute structure — the secret to extraordinary strength-to-weight ratio.',
    icon: '📐',
    color: 'from-kraft-600 to-kraft-500',
  },
  {
    title: 'Die Cutting',
    subtitle: 'Millimeter Precision',
    description: 'Computer-controlled die cutters carve each box template with tolerances measured in fractions of a millimeter.',
    icon: '✂️',
    color: 'from-charcoal-600 to-charcoal-500',
  },
  {
    title: 'Finished Product',
    subtitle: 'Ready to Ship',
    description: 'Quality-inspected, flat-packed, and ready to protect your products on their journey to customers worldwide.',
    icon: '📦',
    color: 'from-champagne-500 to-champagne-400',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const progressWidth = useTransform(scrollYProgress, [0.2, 0.8], ['0%', '100%']);

  return (
    <section ref={sectionRef} id="process" className="section-padding relative overflow-hidden bg-kraft-100/50 dark:bg-charcoal-900/50">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="processGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="currentColor" className="text-kraft-600" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#processGrid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">
            From Tree to Treasure
          </p>
          <h2 className="section-title">Our Process</h2>
          <p className="section-subtitle mx-auto mt-4">
            Every box begins as a sustainable dream and ends as a precision-crafted reality.
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="relative h-1 bg-kraft-200 dark:bg-charcoal-700 rounded-full mb-16 max-w-3xl mx-auto overflow-hidden">
          <motion.div
            style={{ width: progressWidth }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-forest-600 via-kraft-400 to-champagne-400 rounded-full"
          />
        </div>

        {/* Steps */}
        <div className="space-y-0">
          {processSteps.map((step, i) => (
            <ProcessStep key={i} step={step} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index, isInView }: { step: typeof processSteps[0]; index: number; isInView: boolean }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex items-center gap-8 py-8"
    >
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-kraft-200 dark:bg-charcoal-700 hidden md:block" />

      {/* Step number */}
      <div className="hidden md:flex shrink-0 w-16 h-16 items-center justify-center relative z-10">
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-lg`}>
          {step.icon}
        </div>
      </div>

      {/* Content card */}
      <div className={`flex-1 glass-card p-6 md:p-8 ${isEven ? 'md:ml-8' : 'md:ml-8'}`}>
        <div className="flex items-start gap-4 md:gap-0">
          {/* Mobile icon */}
          <div className={`md:hidden shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-xl shadow-lg`}>
            {step.icon}
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-kraft-500 dark:text-kraft-400">
                Step {String(index + 1).padStart(2, '0')}
              </span>
              <div className="w-8 h-px bg-kraft-300 dark:bg-charcoal-600" />
              <span className="font-sans text-[10px] tracking-wider text-forest-600 dark:text-forest-400 uppercase">
                {step.subtitle}
              </span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-charcoal-800 dark:text-kraft-100 mb-2">{step.title}</h3>
            <p className="font-sans text-sm text-charcoal-400 dark:text-charcoal-300 leading-relaxed">{step.description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
