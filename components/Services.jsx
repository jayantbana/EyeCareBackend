'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    title: 'Criminal Defense',
    category: 'Litigation',
    description: 'Expert criminal defense from bails to appeals. Aggressive representation handling all types of criminal matters including revisions and complex cases with proven success.',
    color: 'burgundy',
  },
  {
    title: 'IBC Services',
    category: 'Insolvency',
    description: 'Comprehensive IBC representation for creditors, debtors, and resolution professionals. Expert handling of NCLT matters and insolvency proceedings.',
    color: 'gold',
  },
  {
    title: 'RERA Matters',
    category: 'Real Estate',
    description: 'Navigate RERA complexities with expert counsel. We protect client interests in all real estate disputes and ensure compliance with regulatory requirements.',
    color: 'bronze',
  },
  {
    title: 'PMLA Cases',
    category: 'Defense',
    description: 'Expert legal representation in PMLA disputes. We safeguard clients rights during investigations and provide comprehensive defense strategies.',
    color: 'burgundy',
  },
  {
    title: 'Corporate Law',
    category: 'Advisory',
    description: 'Complete corporate legal services from entity formation to contracts and litigation. Protect your business interests with expert guidance.',
    color: 'gold',
  },
  {
    title: 'Civil Litigation',
    category: 'Disputes',
    description: 'Expert handling of civil disputes, property matters, and contractual disagreements. Section 11 petitions and complex claim resolution.',
    color: 'bronze',
  },
];

const colorClasses = {
  burgundy: 'border-burgundy-500',
  gold: 'border-gold-600',
  bronze: 'border-bronze-500',
};

const categoryColorClasses = {
  burgundy: 'text-burgundy-500',
  gold: 'text-gold-600',
  bronze: 'text-bronze-500',
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="py-24 bg-white section-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-gold-600 tracking-widest uppercase">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-900 mt-4 mb-6">
            Comprehensive <span className="text-gold-600">Legal Solutions</span>
          </h2>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Expert legal services across multiple practice areas to meet all your legal needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`service-card bg-white p-8 border-l-4 ${colorClasses[service.color]} border-t border-r border-b border-charcoal-900/10 cursor-pointer shadow-sm hover:shadow-2xl`}
            >
              <div className="mb-4">
                <span className={`service-category text-xs font-semibold ${categoryColorClasses[service.color]} tracking-wider uppercase`}>
                  {service.category}
                </span>
              </div>
              <h3 className="service-title text-2xl font-serif font-bold text-charcoal-900 mb-4">
                {service.title}
              </h3>
              <p className="service-description text-base text-charcoal-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
