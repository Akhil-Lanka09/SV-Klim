'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactInfo = [
    { icon: '📍', label: 'Visit Us', value: 'Industrial Area, Hyderabad, Telangana 500032' },
    { icon: '📞', label: 'Call Us', value: '+91 98765 43210' },
    { icon: '✉️', label: 'Email Us', value: 'hello@svkpackaging.com' },
    { icon: '🕐', label: 'Working Hours', value: 'Mon - Sat: 9:00 AM - 6:00 PM' },
  ];

  return (
    <section ref={ref} id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-forest-600 dark:text-forest-400 mb-4">Get In Touch</p>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle mx-auto mt-4">Ready to elevate your packaging? Let&apos;s craft something extraordinary together.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <span className="text-2xl shrink-0 mt-1">{info.icon}</span>
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-kraft-500 dark:text-kraft-400 mb-1">{info.label}</p>
                  <p className="font-sans text-charcoal-800 dark:text-kraft-100 font-medium">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Mini map placeholder */}
            <div className="mt-8 h-48 rounded-lg bg-kraft-100 dark:bg-charcoal-700 overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl">🗺️</span>
                  <p className="font-sans text-xs text-kraft-500 dark:text-kraft-400 mt-2">Hyderabad, India</p>
                </div>
              </div>
              {/* Grid overlay for industrial feel */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs><pattern id="mapGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-kraft-600" /></pattern></defs>
                <rect width="100%" height="100%" fill="url(#mapGrid)" />
              </svg>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-card p-12 text-center"
              >
                <span className="text-5xl block mb-4">📬</span>
                <h3 className="font-serif text-2xl font-bold text-charcoal-800 dark:text-kraft-100 mb-2">Message Sent!</h3>
                <p className="font-sans text-kraft-500 dark:text-kraft-300">We&apos;ll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-kraft-500 dark:text-kraft-400 mb-2">Name *</label>
                    <input
                      type="text" required
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      className="input-fold"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-kraft-500 dark:text-kraft-400 mb-2">Email *</label>
                    <input
                      type="email" required
                      value={formData.email}
                      onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                      className="input-fold"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-kraft-500 dark:text-kraft-400 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                      className="input-fold"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-wider text-kraft-500 dark:text-kraft-400 mb-2">Company</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={e => setFormData(p => ({ ...p, company: e.target.value }))}
                      className="input-fold"
                      placeholder="Company name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-xs uppercase tracking-wider text-kraft-500 dark:text-kraft-400 mb-2">Message *</label>
                  <textarea
                    required rows={4}
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    className="input-fold resize-none"
                    placeholder="Tell us about your packaging needs..."
                  />
                </div>
                <button type="submit" className="btn-stamp btn-stamp-primary w-full !rounded-lg">
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
