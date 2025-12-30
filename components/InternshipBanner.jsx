'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

export default function InternshipBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 sm:py-20 md:py-24 bg-burgundy-600 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-gold-500 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-white blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <span className="inline-block px-3 py-1 text-xs font-semibold text-gold-500 tracking-widest uppercase bg-gold-500/10 border border-gold-500/30">
            Join Our Team
          </span>
          
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-4 sm:mb-6 leading-tight">
            Internship Opportunities
          </h2>
          
          {/* Description */}
          <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 sm:mb-10 max-w-2xl mx-auto px-2">
            Gain hands-on experience in litigation, advisory, and consultancy. Work alongside seasoned advocates and learn from real cases in one of the region's most respected chambers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center mb-10 sm:mb-12 px-4 sm:px-0">
            <Link 
              href="/internship"
              className="px-6 sm:px-8 py-3 bg-gold-600 text-white font-semibold text-sm text-center hover:bg-gold-700 transition-all shadow-lg hover:scale-105"
            >
              Apply for Internship
            </Link>
            <a 
              href="#contact"
              className="px-6 sm:px-8 py-3 border-2 border-white text-white font-medium text-sm text-center hover:bg-white hover:text-burgundy-600 transition-all hover:scale-105"
            >
              Learn More
            </a>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 pt-6 sm:pt-8 border-t border-white/20 max-w-xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gold-500 mb-1">
                3-6
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-tight">
                Months<br className="hidden sm:inline" /> Duration
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gold-500 mb-1">
                Live
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-tight">
                Hands-on<br className="hidden sm:inline" /> Training
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gold-500 mb-1">
                Certificate
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-tight">
                Upon<br className="hidden sm:inline" /> Completion
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
