'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    legalMatter: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Send email using EmailJS
      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
        process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID || 'YOUR_CONTACT_TEMPLATE_ID',
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          legalMatter: formData.legalMatter,
          message: formData.message,
          // Timestamp
          submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
      );

      console.log('Contact form email sent:', result.text);
      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        legalMatter: '',
        message: '',
      });

      // Auto-hide success message after 5 seconds
      setTimeout(() => setSubmitStatus(''), 5000);
      
    } catch (error) {
      console.error('Contact form email failed:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <section id="contact" className="py-20 bg-white section-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold text-gold-600 tracking-widest uppercase mb-4 block">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-900 mb-6">
              Schedule a <span className="text-gold-600">Consultation</span>
            </h2>
            <p className="text-base text-charcoal-600 mb-8 leading-relaxed">
              Have a legal matter to discuss? Our experienced team is here to help. 
              Reach out to us and we'll get back to you within 24 hours.
            </p>

            {/* Contact Information Cards */}
            <div className="space-y-4 mb-8">
              {/* Office Address */}
              <div className="flex items-start space-x-4 p-5 bg-cream border-l-4 border-gold-600">
                <div className="w-12 h-12 bg-gold-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal-900 mb-1">Office Address</h3>
                  <p className="text-sm text-charcoal-600">
                    Chamber No. 123, District Courts Complex<br />
                    Sector 16 A, Chandigarh, 160015
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4 p-5 bg-cream border-l-4 border-burgundy-500">
                <div className="w-12 h-12 bg-burgundy-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal-900 mb-1">Phone Number</h3>
                  <a href="tel:+919646462270" className="text-sm text-charcoal-600 hover:text-gold-600 transition-colors">
                    +91 96464 62270
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4 p-5 bg-cream border-l-4 border-bronze-500">
                <div className="w-12 h-12 bg-bronze-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal-900 mb-1">Email Address</h3>
                  <a href="mailto:office@virensibal.com" className="text-sm text-charcoal-600 hover:text-gold-600 transition-colors">
                    office@virensibal.com
                  </a>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start space-x-4 p-5 bg-cream border-l-4 border-gold-600">
                <div className="w-12 h-12 bg-gold-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal-900 mb-1">Office Hours</h3>
                  <p className="text-sm text-charcoal-600">
                    Mon - Fri: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 2:00 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Success/Error Messages */}
            {submitStatus && (
              <div className="mb-6">
                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border-l-4 border-green-500 p-4"
                  >
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <h3 className="text-sm font-semibold text-green-800">Message Sent Successfully! ✅</h3>
                        <p className="text-xs text-green-700 mt-1">
                          We'll get back to you within 24 hours.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border-l-4 border-red-500 p-4"
                  >
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <h3 className="text-sm font-semibold text-red-800">Submission Failed ❌</h3>
                        <p className="text-xs text-red-700 mt-1">
                          Please try again or call us at +91 96464 62270
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            <div className="bg-cream p-8 border-l-4 border-gold-600">
              <h3 className="text-2xl font-serif font-bold text-charcoal-900 mb-6">
                Send us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    Full Name *
                  </label>
                  <input 
                    type="text" 
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                    placeholder="Your full name"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    Subject *
                  </label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                    placeholder="Brief subject of your inquiry"
                  />
                </div>

                {/* Legal Matter Type */}
                <div>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    Type of Legal Matter *
                  </label>
                  <select 
                    name="legalMatter"
                    required
                    value={formData.legalMatter}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                  >
                    <option value="">Select Type</option>
                    <option value="criminal-defense">Criminal Defense</option>
                    <option value="ibc-insolvency">IBC & Insolvency</option>
                    <option value="rera">RERA Matters</option>
                    <option value="corporate-law">Corporate Law</option>
                    <option value="civil-litigation">Civil Litigation</option>
                    <option value="family-law">Family Law</option>
                    <option value="property-law">Property Law</option>
                    <option value="consultation">General Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                    Your Message *
                  </label>
                  <textarea 
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors resize-none"
                    placeholder="Please provide details about your legal matter..."
                  ></textarea>
                </div>

                {/* Privacy Notice */}
                <div className="bg-white p-4 border-l-4 border-burgundy-500">
                  <p className="text-xs text-charcoal-600">
                    <strong>Confidentiality Notice:</strong> All communications are treated with strict confidentiality. 
                    By submitting this form, you agree to our privacy policy.
                  </p>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-6 py-4 text-white font-semibold text-base transition-all shadow-lg hover:shadow-xl ${
                    isSubmitting 
                      ? 'bg-gold-500 cursor-not-allowed' 
                      : 'bg-gold-600 hover:bg-gold-700 hover:scale-[1.02]'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Message...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </span>
                  )}
                </button>

                {!isSubmitting && (
                  <p className="text-xs text-charcoal-600 text-center">
                    We typically respond within 24 hours during business days.
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
