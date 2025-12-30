'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const allTeamMembers = [
  {
    name: 'Viren Sibal',
    position: 'Founder & Senior Advocate',
    details: 'Third-generation advocate with expertise in complex litigation, IBC matters, and criminal defense. Known for honest advice and traditional values with over 15 years of experience.',
    specialization: 'Criminal Defense, IBC, Corporate Law',
    education: 'LL.B., Bar Council of India',
    experience: '15+ Years',
    color: 'gold',
  },
  {
    name: 'Satyam',
    position: 'Associate Advocate',
    details: 'Graduate from Chandigarh University, hailing from Pathankot. Diligent, hardworking and always available to answer client needs and queries with dedication.',
    specialization: 'Civil Litigation, RERA',
    education: 'LL.B., Chandigarh University',
    experience: '3 Years',
    color: 'burgundy',
  },
  {
    name: 'Harshit',
    position: 'Associate Advocate',
    details: 'Panjab University graduate with exceptional ability to grasp complex legal matters. Sincere, hardworking and always ready to assist clients with legal challenges.',
    specialization: 'Corporate Law, Contracts',
    education: 'LL.B., Panjab University',
    experience: '2 Years',
    color: 'bronze',
  },
  {
    name: 'Priya Sharma',
    position: 'Senior Associate',
    details: 'Expert in family law and matrimonial disputes. Known for her empathetic approach and strong courtroom presence. Successfully handled 100+ family law cases.',
    specialization: 'Family Law, Matrimonial',
    education: 'LL.M., Delhi University',
    experience: '8 Years',
    color: 'gold',
  },
  {
    name: 'Rajesh Kumar',
    position: 'Associate Advocate',
    details: 'Specializes in property disputes and land acquisition matters. Strong research skills and comprehensive knowledge of property laws and regulations.',
    specialization: 'Property Law, Real Estate',
    education: 'LL.B., Punjab University',
    experience: '5 Years',
    color: 'burgundy',
  },
  {
    name: 'Neha Verma',
    position: 'Junior Associate',
    details: 'Recent law graduate with passion for constitutional law and public interest litigation. Assists in research and case preparation with meticulous attention to detail.',
    specialization: 'Constitutional Law, PIL',
    education: 'LL.B., Chandigarh University',
    experience: '1 Year',
    color: 'bronze',
  },
  {
    name: 'Abhishek',
    position: 'Senior Clerk',
    details: 'The backbone of our chamber. Handles all documentation and filing needs with efficiency and precision. Quick to respond, highly prompt and reliable in execution.',
    specialization: 'Documentation, Court Filing',
    education: 'B.Com, Secretarial Course',
    experience: '10 Years',
    color: 'gold',
  },
  {
    name: 'Kavita Singh',
    position: 'Paralegal',
    details: 'Experienced paralegal providing essential support in case management, legal research, and client communication. Ensures smooth workflow and timely case updates.',
    specialization: 'Legal Research, Case Management',
    education: 'Paralegal Certification',
    experience: '6 Years',
    color: 'burgundy',
  },
  {
    name: 'Amit Malhotra',
    position: 'Office Manager',
    details: 'Manages day-to-day operations, client appointments, and administrative tasks. Ensures efficient office management and maintains professional environment.',
    specialization: 'Administration, Operations',
    education: 'MBA, Business Management',
    experience: '7 Years',
    color: 'bronze',
  },
  {
    name: 'Ritu Kapoor',
    position: 'Client Relations Manager',
    details: 'First point of contact for clients. Handles inquiries, schedules consultations, and maintains strong client relationships with professional courtesy.',
    specialization: 'Client Relations, Communication',
    education: 'B.A., Communication',
    experience: '4 Years',
    color: 'gold',
  },
  {
    name: 'Support Staff Team',
    position: 'Administrative Support',
    details: 'Our dedicated support team ensures smooth daily operations. Eager, supportive and always ready to help with client requirements and office needs.',
    specialization: 'Administrative Support',
    education: 'Various Qualifications',
    experience: 'Experienced Team',
    color: 'burgundy',
  },
];

const colorClasses = {
  gold: 'border-gold-600 bg-gold-600',
  burgundy: 'border-burgundy-500 bg-burgundy-500',
  bronze: 'border-bronze-500 bg-bronze-500',
};

const positionColors = {
  gold: 'text-gold-600',
  burgundy: 'text-burgundy-500',
  bronze: 'text-bronze-500',
};

export default function TeamPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 bg-white">
        {/* Hero Section */}
        <section className="py-16 bg-charcoal-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500 blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold text-gold-500 tracking-widest uppercase">
                Meet Our Team
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 mb-6">
                Legal Experts Committed to <span className="text-gold-500">Your Success</span>
              </h1>
              <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                Our diverse team of legal professionals brings together decades of combined experience, 
                specialized expertise, and unwavering dedication to client success.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Team Grid */}
        <section ref={ref} className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allTeamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="team-card bg-white p-8 border-l-4 border-t border-r border-b border-charcoal-900/10 shadow-sm hover:shadow-2xl group"
                >
                  {/* Avatar */}
                  <div className="mb-6">
                    <div className={`team-avatar w-20 h-20 ${colorClasses[member.color]} flex items-center justify-center mb-4`}>
                      <span className="text-3xl font-serif font-bold text-white">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                  </div>

                  {/* Name & Position */}
                  <h3 className="text-2xl font-serif font-bold text-charcoal-900 mb-2">
                    {member.name}
                  </h3>
                  <p className={`text-sm font-semibold ${positionColors[member.color]} mb-4 uppercase tracking-wide`}>
                    {member.position}
                  </p>

                  {/* Details */}
                  <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                    {member.details}
                  </p>

                  {/* Info Grid */}
                  <div className="space-y-3 pt-6 border-t border-charcoal-900/10">
                    <div>
                      <p className="text-xs font-semibold text-charcoal-900 mb-1">Specialization</p>
                      <p className="text-xs text-charcoal-600">{member.specialization}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs font-semibold text-charcoal-900 mb-1">Education</p>
                        <p className="text-xs text-charcoal-600">{member.education}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-charcoal-900 mb-1">Experience</p>
                        <p className="text-xs text-charcoal-600">{member.experience}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-charcoal-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                Need Legal Assistance?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Our team is ready to provide expert legal counsel tailored to your specific needs. 
                Schedule a consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/#contact"
                  className="px-8 py-3 bg-gold-600 text-white font-semibold text-sm hover:bg-gold-700 transition-all shadow-lg inline-block"
                >
                  Schedule Consultation
                </a>
                <a 
                  href="/#services"
                  className="px-8 py-3 border-2 border-white text-white font-medium text-sm hover:bg-white hover:text-charcoal-900 transition-all inline-block"
                >
                  View Our Services
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Team Stats */}
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl font-serif font-bold text-gold-600 mb-2">11</h3>
                <p className="text-sm text-charcoal-600 font-medium">Team Members</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center"
              >
                <h3 className="text-4xl font-serif font-bold text-burgundy-500 mb-2">50+</h3>
                <p className="text-sm text-charcoal-600 font-medium">Combined Years</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-center"
              >
                <h3 className="text-4xl font-serif font-bold text-bronze-500 mb-2">8</h3>
                <p className="text-sm text-charcoal-600 font-medium">Specializations</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-center"
              >
                <h3 className="text-4xl font-serif font-bold text-gold-600 mb-2">1000+</h3>
                <p className="text-sm text-charcoal-600 font-medium">Cases Handled</p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
