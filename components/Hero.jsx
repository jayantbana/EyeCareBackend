'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 bg-white section-transition">
      {/* Subtle background accent */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-3 py-1 bg-gold-500/10 border border-gold-600/30 mb-4 sm:mb-6"
            >
              <span className="text-xs text-gold-700 font-medium tracking-wider">
                LITIGATION • ADVISORY • CONSULTANCY
              </span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-charcoal-900 leading-tight mb-4 sm:mb-6">
              Result-Oriented
              <span className="block text-gold-600">Legal Excellence</span>
            </h1>
            
            <p className="text-base sm:text-lg text-charcoal-600 leading-relaxed mb-6 sm:mb-8 max-w-xl font-sans">
              A third-generation advocate with a modern approach towards litigation while preserving traditional values. Expert guidance backed by years of experience.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <a 
                href="#contact"
                className="px-6 sm:px-8 py-3 bg-gold-600 text-white font-medium text-sm text-center hover:bg-gold-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Schedule Consultation
              </a>
              <a 
                href="#services"
                className="px-6 sm:px-8 py-3 border-2 border-charcoal-900 text-charcoal-900 font-medium text-sm text-center hover:bg-charcoal-900 hover:text-white transition-all hover:scale-105"
              >
                Our Services
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-gold-500/20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gold-600 mb-1">15+</h3>
                <p className="text-xs sm:text-sm text-charcoal-600">Years Experience</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gold-600 mb-1">500+</h3>
                <p className="text-xs sm:text-sm text-charcoal-600">Cases Won</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gold-600 mb-1">98%</h3>
                <p className="text-xs sm:text-sm text-charcoal-600">Success Rate</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[500px] sm:h-[600px] bg-gradient-to-br from-charcoal-900 to-burgundy-600 border-4 border-gold-500/30"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
