import type { Metadata } from 'next';
import ContactSection from '@/components/contact/ContactSection';
import QuoteBuilder from '@/components/quote/QuoteBuilder';

export const metadata: Metadata = {
  title: 'Contact Us | SVK Packaging',
  description: 'Get in touch with SVK Packaging. Request a custom quote, ask a question, or visit our manufacturing facility in Hyderabad.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <div className="relative py-16 md:py-24 bg-gradient-to-b from-kraft-100 to-kraft-50 dark:from-charcoal-900 dark:to-charcoal-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/textures/grain.svg')] opacity-[0.04]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">Get In Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-800 dark:text-kraft-100 mb-4">
            Contact Us
          </h1>
          <p className="font-sans text-lg text-charcoal-400 dark:text-charcoal-300 max-w-2xl mx-auto leading-relaxed">
            Ready to elevate your packaging? Whether you need a quick quote or a custom solution, we&apos;re here to help.
          </p>
        </div>
      </div>

      <QuoteBuilder />
      <ContactSection />
    </div>
  );
}
