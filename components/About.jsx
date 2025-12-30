'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-24 bg-charcoal-900 section-transition relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-burgundy-500 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-burgundy-600 to-charcoal-900 overflow-hidden border-4 border-gold-500/30">
              <div className="w-full h-full flex items-center justify-center text-white text-6xl font-serif font-bold">
                VS
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold-600 shadow-2xl p-6"
            >
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-white">15+</p>
                <p className="text-sm text-white/90 mt-1">Years of Practice</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold text-gold-500 tracking-widest uppercase">
              About the Founder
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-6">
              Adv. <span className="text-gold-500">Viren Sibal</span>
            </h2>
            <h3 className="text-xl font-medium text-white/80 mb-6">
              Third-Generation Advocate
            </h3>
            
            <p className="text-base text-white/70 leading-relaxed mb-4">
              Viren Sibal represents the third generation of legal excellence in his family, bringing a unique blend of traditional wisdom and contemporary legal expertise. His approach combines the time-honored values of integrity and dedication with modern litigation strategies.
            </p>
            
            <p className="text-base text-white/70 leading-relaxed mb-4">
              Having trained under one of the best chambers in the country, Viren has developed a reputation for providing honest, truthful advice and achieving result-oriented outcomes for his clients. His practice spans complex litigation, insolvency matters, criminal defense, and corporate advisory.
            </p>

            <p className="text-base text-white/70 leading-relaxed mb-8">
              With over 15 years of experience and a proven track record of 500+ successful cases, Viren Sibal has established himself as a trusted legal partner for individuals and corporations seeking expert representation.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Education', value: 'LL.B., Bar Council Certified' },
                { title: 'Specialization', value: 'Litigation & Advisory' },
                { title: 'Bar Association', value: 'Punjab & Haryana HC' },
                { title: 'Experience', value: '15+ Years' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
                  className="p-5 bg-white/5 border-l-4 border-gold-500 backdrop-blur-sm hover:bg-white/10 transition-all"
                >
                  <h4 className="text-sm font-semibold text-gold-500 mb-2">{item.title}</h4>
                  <p className="text-sm text-white/70">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
