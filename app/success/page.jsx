'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 bg-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto px-4 sm:px-6 text-center"
        >
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-900 mb-4">
            Message Sent Successfully!
          </h1>
          <p className="text-lg text-charcoal-600 mb-8 leading-relaxed">
            Thank you for contacting Office of Viren Sibal. We've received your inquiry and will get back to you within 24 hours during business days.
          </p>

          {/* Info Box */}
          <div className="bg-cream p-6 border-l-4 border-gold-600 mb-8">
            <p className="text-sm text-charcoal-700">
              <strong>What happens next?</strong><br />
              Our team will review your message and contact you via email or phone. 
              For urgent matters, please call us directly at <strong>+91 96464 62270</strong>.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/"
              className="px-8 py-3 bg-gold-600 text-white font-semibold text-sm hover:bg-gold-700 transition-all shadow-lg text-center"
            >
              Back to Home
            </Link>
            <Link 
              href="/#services"
              className="px-8 py-3 border-2 border-charcoal-900 text-charcoal-900 font-medium text-sm hover:bg-charcoal-900 hover:text-white transition-all text-center"
            >
              View Our Services
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
