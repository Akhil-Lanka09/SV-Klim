'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { products, productCategories, type Product } from '@/data/products';

export default function ProductSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory);

  return (
    <section ref={sectionRef} id="products" className="section-padding relative">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">
            The Living Catalog
          </p>
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle mx-auto mt-4">
            From delicate pastry boxes to heavy-duty industrial containers — every product engineered with precision.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mt-10"
        >
          {productCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full font-sans text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-kraft-400 text-kraft-900 shadow-kraft dark:bg-amber-glow dark:text-charcoal-900'
                  : 'bg-kraft-100 text-kraft-600 hover:bg-kraft-200 dark:bg-charcoal-700 dark:text-kraft-300 dark:hover:bg-charcoal-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Product Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
        <AnimatePresence mode="popLayout">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} onSelect={setSelectedProduct} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Product Card ─── */
function ProductCard({ product, index, onSelect }: { product: Product; index: number; onSelect: (p: Product) => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x: y, y: x });
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={() => onSelect(product)}
      className="group relative glass-card cursor-pointer hover-magnetic"
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
    >
      {/* Dieline marks */}
      <div className="absolute inset-0 dieline-marks opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-kraft-100 dark:bg-charcoal-700">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Grain overlay on image */}
        <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-multiply" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
          <span className="font-sans text-sm text-white font-medium">Click to explore →</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 group-hover:text-kraft-500 dark:group-hover:text-amber-glow transition-colors duration-300">
            {product.name}
          </h3>
          {/* Floating tag */}
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="shrink-0 ml-2 px-2 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider bg-forest-600/10 text-forest-600 dark:bg-forest-400/10 dark:text-forest-400 rounded"
          >
            {product.category}
          </motion.span>
        </div>
        <p className="text-sm text-charcoal-400 dark:text-charcoal-300 font-sans line-clamp-2 mb-4 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between text-xs font-sans text-kraft-500 dark:text-kraft-400">
          <span>{product.material.split('/')[0].trim()}</span>
          <span className="font-medium text-kraft-600 dark:text-amber-glow">{product.priceRange}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Product Modal ─── */
function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [activeColor, setActiveColor] = useState(product.colors[0]);

  const colorMap: Record<string, string> = {
    kraft: 'bg-kraft-400', white: 'bg-white border border-kraft-200',
    printed: 'bg-gradient-to-br from-kraft-300 to-forest-600',
    clear: 'bg-white/40 border border-kraft-200',
    'natural-brown': 'bg-kraft-500',
    'pink-antistatic': 'bg-pink-200', tinted: 'bg-kraft-300/60',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-kraft-50 dark:bg-charcoal-800 rounded-xl shadow-2xl"
      >
        {/* Close button */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-kraft-200/50 dark:bg-charcoal-700/50 hover:bg-kraft-300 dark:hover:bg-charcoal-600 transition-colors" aria-label="Close">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {/* Header image area */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-kraft-50 dark:from-charcoal-800 via-transparent to-transparent" />
        </div>

        <div className="p-8">
          <h3 className="font-serif text-3xl font-bold text-charcoal-800 dark:text-kraft-100 mb-2">{product.name}</h3>
          <p className="font-sans text-kraft-500 dark:text-kraft-300 mb-6 leading-relaxed">{product.description}</p>

          {/* Color customizer */}
          <div className="mb-6">
            <h4 className="font-sans text-sm font-semibold text-charcoal-600 dark:text-kraft-200 mb-3 uppercase tracking-wider">Material Finish</h4>
            <div className="flex gap-3">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setActiveColor(color)}
                  className={`w-10 h-10 rounded-full ${colorMap[color] || 'bg-kraft-400'} transition-all duration-300 ${
                    activeColor === color ? 'ring-2 ring-kraft-500 ring-offset-2 dark:ring-amber-glow dark:ring-offset-charcoal-800 scale-110' : 'hover:scale-105'
                  }`}
                  aria-label={`Select ${color} finish`}
                />
              ))}
            </div>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-kraft-100/50 dark:bg-charcoal-700/50 rounded-lg">
              <p className="text-xs font-sans text-kraft-500 dark:text-kraft-400 uppercase tracking-wider mb-1">Dimensions</p>
              <p className="font-sans font-medium text-charcoal-800 dark:text-kraft-100 text-sm">{product.dimensions}</p>
            </div>
            <div className="p-4 bg-kraft-100/50 dark:bg-charcoal-700/50 rounded-lg">
              <p className="text-xs font-sans text-kraft-500 dark:text-kraft-400 uppercase tracking-wider mb-1">Material</p>
              <p className="font-sans font-medium text-charcoal-800 dark:text-kraft-100 text-sm">{product.material}</p>
            </div>
          </div>

          {/* Features */}
          <div className="mb-6">
            <h4 className="font-sans text-sm font-semibold text-charcoal-600 dark:text-kraft-200 mb-3 uppercase tracking-wider">Features</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm font-sans text-charcoal-600 dark:text-kraft-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-600 dark:bg-forest-400 mt-1.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Use cases */}
          <div className="mb-8">
            <h4 className="font-sans text-sm font-semibold text-charcoal-600 dark:text-kraft-200 mb-3 uppercase tracking-wider">Ideal For</h4>
            <div className="flex flex-wrap gap-2">
              {product.useCases.map((uc, i) => (
                <span key={i} className="px-3 py-1.5 bg-kraft-100 dark:bg-charcoal-700 rounded-full text-xs font-sans text-kraft-600 dark:text-kraft-300">
                  {uc}
                </span>
              ))}
            </div>
          </div>

          <a href="#quote" onClick={onClose} className="btn-stamp btn-stamp-secondary w-full !rounded-lg text-center block">
            Request a Quote for {product.shortName}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
