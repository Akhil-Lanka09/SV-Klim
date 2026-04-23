'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const textures = [
  { name: 'Kraft Brown', color: 'bg-kraft-400', desc: 'Classic unbleached' },
  { name: 'Corrugated B-Flute', color: 'bg-kraft-500', desc: '3mm flute height' },
  { name: 'White Liner', color: 'bg-white border border-kraft-200', desc: 'Clean premium finish' },
  { name: 'Recycled Gray', color: 'bg-charcoal-300', desc: '100% post-consumer' },
  { name: 'Glossy Coated', color: 'bg-gradient-to-br from-kraft-200 to-kraft-100', desc: 'UV-resistant coat' },
  { name: 'Matte Finish', color: 'bg-kraft-300', desc: 'Soft touch feel' },
  { name: 'E-Flute Micro', color: 'bg-kraft-600', desc: '1.5mm ultra-thin' },
  { name: 'Wax Coated', color: 'bg-champagne-300', desc: 'Moisture barrier' },
];

export default function TextureGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 px-6"
      >
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-kraft-500 dark:text-kraft-400 mb-4">
          Material Palette
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal-800 dark:text-kraft-100">
          Texture Gallery
        </h2>
      </motion.div>

      {/* Infinite marquee - Row 1 */}
      <div className="relative mb-4">
        <div className="flex animate-marquee gap-4">
          {[...textures, ...textures].map((tex, i) => (
            <TextureSwatch key={`a-${i}`} texture={tex} />
          ))}
        </div>
      </div>

      {/* Infinite marquee - Row 2 (reverse) */}
      <div className="relative">
        <div className="flex animate-marquee-reverse gap-4">
          {[...textures.reverse(), ...textures].map((tex, i) => (
            <TextureSwatch key={`b-${i}`} texture={tex} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TextureSwatch({ texture }: { texture: typeof textures[0] }) {
  return (
    <div className="group shrink-0 w-48 cursor-pointer">
      <div className={`relative h-32 rounded-lg ${texture.color} overflow-hidden transition-transform duration-300 group-hover:scale-105`}>
        {/* Grain overlay */}
        <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-20 mix-blend-multiply" />
        {/* Magnify effect on hover */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 flex items-center justify-center">
          <svg className="w-8 h-8 text-charcoal-800/0 group-hover:text-charcoal-800/40 transition-all duration-300 scale-50 group-hover:scale-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </div>
      </div>
      <div className="mt-2 px-1">
        <p className="font-sans text-sm font-medium text-charcoal-800 dark:text-kraft-100">{texture.name}</p>
        <p className="font-sans text-xs text-kraft-500 dark:text-kraft-400">{texture.desc}</p>
      </div>
    </div>
  );
}
