import type { Metadata } from 'next';
import AboutSection from '@/components/about/AboutSection';
import FounderSection from '@/components/about/FounderSection';
import WhyChooseUs from '@/components/about/WhyChooseUs';

export const metadata: Metadata = {
  title: 'About Us | SVK Packaging',
  description: 'Learn about SVK Packaging — our story, our founder, and our mission to transform cardboard into art while keeping sustainability at heart.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <div className="relative py-16 md:py-24 bg-gradient-to-b from-champagne-100 to-kraft-50 dark:from-charcoal-900 dark:to-charcoal-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-[0.04]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">Our Story</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">
            About SVK Packaging
          </h1>
          <p className="font-sans text-lg text-charcoal-400 dark:text-charcoal-300 max-w-2xl mx-auto leading-relaxed">
            Born from passion, built on precision. We believe every box deserves to be a masterpiece.
          </p>
        </div>
      </div>

      <AboutSection />
      <FounderSection />
      <WhyChooseUs />
    </div>
  );
}
