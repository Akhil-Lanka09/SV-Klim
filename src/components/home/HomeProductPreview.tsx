'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { products } from '@/data/products';

export default function HomeProductPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Show first 6 products as preview
  const previewProducts = products.slice(0, 6);

  return (
    <section ref={ref} id="products-preview" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">
            The Living Catalog
          </p>
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle mx-auto mt-4">
            From delicate pastry boxes to heavy-duty industrial containers — every product engineered with precision.
          </p>
        </motion.div>

        {/* Product Grid — 6 items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {previewProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group glass-card cursor-pointer hover-magnetic overflow-hidden"
            >
              <Link href="/products" className="block">
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-kraft-100 dark:bg-charcoal-700">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                    <span className="font-sans text-sm text-white font-medium">View details →</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-charcoal-800 dark:text-kraft-100 group-hover:text-kraft-500 dark:group-hover:text-amber-glow transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-sm text-charcoal-400 dark:text-charcoal-300 font-sans line-clamp-2 mt-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/products" className="btn-stamp btn-stamp-outline !rounded-full !px-10">
            View All Products →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
