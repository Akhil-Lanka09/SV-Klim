'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { products } from '@/data/products';

const steps = ['Product', 'Size', 'Material', 'Quantity', 'Details'];

const sizes = ['Small (up to 6")', 'Medium (6"-12")', 'Large (12"-24")', 'Extra Large (24"+)', 'Custom'];
const materials = ['Standard Kraft', 'White Liner', 'Corrugated B-Flute', 'Corrugated C-Flute', 'Double Wall', 'Food Grade'];
const quantities = ['100-500', '500-1,000', '1,000-5,000', '5,000-10,000', '10,000+'];

export default function QuoteBuilder() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({
    product: '', size: '', material: '', quantity: '', name: '', email: '', phone: '', notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const canProceed = () => {
    switch (currentStep) {
      case 0: return !!selections.product;
      case 1: return !!selections.size;
      case 2: return !!selections.material;
      case 3: return !!selections.quantity;
      case 4: return !!selections.name && !!selections.email;
      default: return false;
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <section ref={ref} id="quote" className="section-padding relative bg-gradient-to-b from-kraft-100/50 to-kraft-50 dark:from-charcoal-900/50 dark:to-charcoal-800">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">Build Your Order</p>
          <h2 className="section-title">Get a Quote</h2>
          <p className="section-subtitle mx-auto mt-4">Tell us what you need. We&apos;ll craft a custom quote within 24 hours.</p>
        </motion.div>

        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="glass-card p-6 md:p-8"
          >
            {/* Progress bar - tape unroll effect */}
            <div className="flex items-center gap-1 mb-8">
              {steps.map((step, i) => (
                <div key={step} className="flex-1 flex items-center gap-1">
                  <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                    i <= currentStep ? 'bg-kraft-400 dark:bg-amber-glow' : 'bg-kraft-200 dark:bg-charcoal-700'
                  }`} />
                  {i < steps.length - 1 && <div className="w-1" />}
                </div>
              ))}
            </div>

            {/* Step labels */}
            <div className="flex justify-between mb-8 px-1">
              {steps.map((step, i) => (
                <span key={step} className={`font-sans text-[10px] md:text-xs transition-colors duration-300 ${
                  i <= currentStep ? 'text-kraft-600 dark:text-amber-glow font-medium' : 'text-kraft-300 dark:text-charcoal-600'
                }`}>
                  {step}
                </span>
              ))}
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="min-h-[240px]"
              >
                {currentStep === 0 && (
                  <div>
                    <h3 className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">Select a Product</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {products.map(p => (
                        <button
                          key={p.id}
                          onClick={() => setSelections(s => ({ ...s, product: p.id }))}
                          className={`p-4 rounded-lg text-left transition-all duration-300 ${
                            selections.product === p.id
                              ? 'bg-kraft-400/20 border-2 border-kraft-400 dark:bg-amber-glow/10 dark:border-amber-glow'
                              : 'bg-kraft-100/50 dark:bg-charcoal-700/50 border-2 border-transparent hover:border-kraft-300 dark:hover:border-charcoal-500'
                          }`}
                        >
                          <p className="font-sans text-sm font-medium text-charcoal-800 dark:text-kraft-100">{p.shortName}</p>
                          <p className="font-sans text-[10px] text-kraft-500 dark:text-kraft-400 mt-1">{p.category}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div>
                    <h3 className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">Choose Size</h3>
                    <div className="space-y-3">
                      {sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelections(s => ({ ...s, size }))}
                          className={`w-full p-4 rounded-lg text-left transition-all duration-300 flex items-center justify-between ${
                            selections.size === size
                              ? 'bg-kraft-400/20 border-2 border-kraft-400 dark:bg-amber-glow/10 dark:border-amber-glow'
                              : 'bg-kraft-100/50 dark:bg-charcoal-700/50 border-2 border-transparent hover:border-kraft-300'
                          }`}
                        >
                          <span className="font-sans text-sm text-charcoal-800 dark:text-kraft-100">{size}</span>
                          {selections.size === size && <span className="text-kraft-500 dark:text-amber-glow">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div>
                    <h3 className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">Pick Material</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {materials.map(mat => (
                        <button
                          key={mat}
                          onClick={() => setSelections(s => ({ ...s, material: mat }))}
                          className={`p-4 rounded-lg text-left transition-all duration-300 ${
                            selections.material === mat
                              ? 'bg-kraft-400/20 border-2 border-kraft-400 dark:bg-amber-glow/10 dark:border-amber-glow'
                              : 'bg-kraft-100/50 dark:bg-charcoal-700/50 border-2 border-transparent hover:border-kraft-300'
                          }`}
                        >
                          <span className="font-sans text-sm text-charcoal-800 dark:text-kraft-100">{mat}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div>
                    <h3 className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">Quantity Range</h3>
                    <div className="space-y-3">
                      {quantities.map(qty => (
                        <button
                          key={qty}
                          onClick={() => setSelections(s => ({ ...s, quantity: qty }))}
                          className={`w-full p-4 rounded-lg text-left transition-all duration-300 flex items-center justify-between ${
                            selections.quantity === qty
                              ? 'bg-kraft-400/20 border-2 border-kraft-400 dark:bg-amber-glow/10 dark:border-amber-glow'
                              : 'bg-kraft-100/50 dark:bg-charcoal-700/50 border-2 border-transparent hover:border-kraft-300'
                          }`}
                        >
                          <span className="font-sans text-sm text-charcoal-800 dark:text-kraft-100">{qty} units</span>
                          {selections.quantity === qty && <span className="text-kraft-500 dark:text-amber-glow">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div>
                    <h3 className="font-serif text-xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">Your Details</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input type="text" placeholder="Your Name *" required value={selections.name}
                          onChange={e => setSelections(s => ({ ...s, name: e.target.value }))}
                          className="input-fold" />
                        <input type="email" placeholder="Email Address *" required value={selections.email}
                          onChange={e => setSelections(s => ({ ...s, email: e.target.value }))}
                          className="input-fold" />
                      </div>
                      <input type="tel" placeholder="Phone Number" value={selections.phone}
                        onChange={e => setSelections(s => ({ ...s, phone: e.target.value }))}
                        className="input-fold" />
                      <textarea placeholder="Additional notes..." rows={3} value={selections.notes}
                        onChange={e => setSelections(s => ({ ...s, notes: e.target.value }))}
                        className="input-fold resize-none" />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-kraft-200 dark:border-charcoal-700">
              <button
                onClick={() => setCurrentStep(s => Math.max(0, s - 1))}
                disabled={currentStep === 0}
                className="font-sans text-sm text-kraft-500 dark:text-kraft-400 hover:text-kraft-700 dark:hover:text-kraft-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                ← Back
              </button>
              {currentStep < steps.length - 1 ? (
                <button
                  onClick={() => setCurrentStep(s => s + 1)}
                  disabled={!canProceed()}
                  className="btn-stamp btn-stamp-primary !py-2.5 !px-8 !text-sm !rounded-full disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  className="btn-stamp btn-stamp-secondary !py-2.5 !px-8 !text-sm !rounded-full disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Submit Quote Request
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-12 text-center"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="font-serif text-3xl font-bold text-charcoal-800 dark:text-kraft-100 mb-3">Quote Request Submitted!</h3>
            <p className="font-sans text-kraft-500 dark:text-kraft-300 mb-2">We&apos;ll prepare your custom quote within 24 hours.</p>
            <p className="font-sans text-sm text-kraft-400 dark:text-kraft-500">A confirmation email has been sent to {selections.email}</p>
            {/* Summary */}
            <div className="mt-8 p-6 bg-kraft-100/50 dark:bg-charcoal-700/50 rounded-lg text-left max-w-sm mx-auto space-y-2">
              <p className="font-sans text-xs text-kraft-500 dark:text-kraft-400"><span className="font-medium">Product:</span> {selections.product}</p>
              <p className="font-sans text-xs text-kraft-500 dark:text-kraft-400"><span className="font-medium">Size:</span> {selections.size}</p>
              <p className="font-sans text-xs text-kraft-500 dark:text-kraft-400"><span className="font-medium">Material:</span> {selections.material}</p>
              <p className="font-sans text-xs text-kraft-500 dark:text-kraft-400"><span className="font-medium">Quantity:</span> {selections.quantity}</p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
