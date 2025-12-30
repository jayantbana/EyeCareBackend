'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

const teamMembers = [
  {
    name: 'Viren Sibal',
    position: 'Founder & Senior Advocate',
    details: 'Third-generation advocate with expertise in complex litigation, IBC matters, and criminal defense.',
  },
  {
    name: 'Satyam',
    position: 'Associate Advocate',
    details: 'Graduate from Chandigarh University. Diligent, hardworking and always available for client needs.',
  },
  {
    name: 'Harshit',
    position: 'Associate Advocate',
    details: 'Panjab University graduate with exceptional ability to grasp complex legal matters.',
  },
  {
    name: 'Abhishek',
    position: 'Senior Clerk',
    details: 'Handles all documentation and filing needs with efficiency. Quick to respond and highly prompt.',
  },
  {
    name: 'Support Staff',
    position: 'Administrative Team',
    details: 'Our dedicated support team ensures smooth operations and client satisfaction.',
  },
];

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" ref={ref} className="py-24 bg-charcoal-900 section-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-gold-500 tracking-widest uppercase">
            Our Team
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-6">
            Expert <span className="text-gold-500">Legal Professionals</span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Our skilled team of litigators is committed to achieving the best possible outcomes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="team-card bg-white/5 backdrop-blur-sm p-8 border-l-4 border-gold-500 border-t border-r border-b border-white/10 hover:bg-white/10"
            >
              <div className="mb-6">
                <div className="team-avatar w-16 h-16 bg-gold-500 flex items-center justify-center mb-4">
                  <span className="text-2xl font-serif font-bold text-white">
                    {member.name.charAt(0)}
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">
                {member.name}
              </h3>
              <p className="text-sm text-gold-500 font-medium mb-4">
                {member.position}
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                {member.details}
              </p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link href="/team" className="h-full team-card bg-gold-600 p-8 border-4 border-gold-500 flex flex-col items-center justify-center text-center min-h-[300px] hover:bg-gold-700">
              <div className="w-16 h-16 bg-white flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-gold-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-white mb-2">
                View All Team Members
              </h3>
              <p className="text-sm text-white/90">
                Explore our complete team
              </p>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
