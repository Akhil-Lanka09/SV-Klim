import type { Metadata } from 'next';
import ProductSection from '@/components/products/ProductSection';

export const metadata: Metadata = {
  title: 'Products | SVK Packaging',
  description: 'Explore our complete range of premium cardboard packaging solutions — shipping boxes, food packaging, bottle carriers, kraft boxes, and more.',
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <div className="relative py-16 md:py-24 bg-gradient-to-b from-kraft-100 to-kraft-50 dark:from-charcoal-900 dark:to-charcoal-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-[0.04]" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="productGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-kraft-600" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#productGrid)" />
        </svg>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">The Living Catalog</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">
            Our Products
          </h1>
          <p className="font-sans text-lg text-charcoal-400 dark:text-charcoal-300 max-w-2xl mx-auto leading-relaxed">
            10 product lines, infinite possibilities. Every box is engineered for performance, designed for beauty, and crafted for sustainability.
          </p>
        </div>
      </div>

      {/* Full Product Grid */}
      <ProductSection />
    </div>
  );
}
