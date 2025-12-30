'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

export default function InternshipPage() {
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    currentAddress: '',
    permanentAddress: '',
    
    // Academic Information
    currentInstitution: '',
    institutionAddress: '',
    degree: '',
    currentYear: '',
    expectedGraduation: '',
    cgpa: '',
    barCouncilRecognized: '',
    
    // Internship Details
    preferredDuration: '',
    preferredStartDate: '',
    areaOfInterest: '',
    previousInternship: '',
    previousInternshipDetails: '',
    
    // Additional Information
    skills: '',
    languages: '',
    motivation: '',
    availability: '',
    
    // References
    referenceName: '',
    referenceDesignation: '',
    referenceContact: '',
    referenceEmail: '',
  });

  const [sameAddress, setSameAddress] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Initialize EmailJS (replace with your credentials)
      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
        {
          // Personal Information
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          currentAddress: formData.currentAddress,
          permanentAddress: formData.permanentAddress,
          
          // Academic Information
          currentInstitution: formData.currentInstitution,
          institutionAddress: formData.institutionAddress,
          degree: formData.degree,
          currentYear: formData.currentYear,
          expectedGraduation: formData.expectedGraduation,
          cgpa: formData.cgpa,
          barCouncilRecognized: formData.barCouncilRecognized,
          
          // Internship Details
          preferredDuration: formData.preferredDuration,
          preferredStartDate: formData.preferredStartDate,
          areaOfInterest: formData.areaOfInterest,
          previousInternship: formData.previousInternship,
          previousInternshipDetails: formData.previousInternshipDetails || 'N/A',
          availability: formData.availability,
          
          // Additional Information
          skills: formData.skills || 'Not specified',
          languages: formData.languages,
          motivation: formData.motivation,
          
          // References
          referenceName: formData.referenceName || 'Not provided',
          referenceDesignation: formData.referenceDesignation || 'Not provided',
          referenceContact: formData.referenceContact || 'Not provided',
          referenceEmail: formData.referenceEmail || 'Not provided',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
      );

      console.log('Email sent successfully:', result.text);
      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        currentAddress: '',
        permanentAddress: '',
        currentInstitution: '',
        institutionAddress: '',
        degree: '',
        currentYear: '',
        expectedGraduation: '',
        cgpa: '',
        barCouncilRecognized: '',
        preferredDuration: '',
        preferredStartDate: '',
        areaOfInterest: '',
        previousInternship: '',
        previousInternshipDetails: '',
        skills: '',
        languages: '',
        motivation: '',
        availability: '',
        referenceName: '',
        referenceDesignation: '',
        referenceContact: '',
        referenceEmail: '',
      });
      setSameAddress(false);

      // Auto-hide success message after 5 seconds
      setTimeout(() => setSubmitStatus(''), 5000);
      
    } catch (error) {
      console.error('Email sending failed:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Auto-fill permanent address if same as current
    if (name === 'currentAddress' && sameAddress) {
      setFormData({ ...formData, [name]: value, permanentAddress: value });
    }
  };

  const handleAddressCheckbox = (e) => {
    setSameAddress(e.target.checked);
    if (e.target.checked) {
      setFormData({ ...formData, permanentAddress: formData.currentAddress });
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 bg-white">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-charcoal-900 to-burgundy-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500 blur-3xl"></div>
          </div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold text-gold-500 tracking-widest uppercase">
                Join Our Chamber
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 mb-6">
                Legal Internship Application
              </h1>
              <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
                Apply for an enriching internship experience with one of the region's most respected legal chambers. 
                Gain practical knowledge under expert guidance.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Success/Error Messages */}
        {submitStatus && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
            {submitStatus === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border-l-4 border-green-500 p-6"
              >
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-green-800">Application Submitted Successfully! ✅</h3>
                    <p className="text-sm text-green-700 mt-1">
                      Thank you for applying. We've received your application and will review it carefully. We'll contact you within 7-10 business days.
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border-l-4 border-red-500 p-6"
              >
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-red-800">Submission Failed ❌</h3>
                    <p className="text-sm text-red-700 mt-1">
                      Something went wrong. Please try again or contact us directly at <strong>+91 96464 62270</strong>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Application Form */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-cream p-8 md:p-12 border-l-4 border-gold-600">
                <div className="mb-8">
                  <h2 className="text-2xl font-serif font-bold text-charcoal-900 mb-2">
                    Application Form
                  </h2>
                  <p className="text-sm text-charcoal-600">
                    Please fill out all required fields marked with an asterisk (*)
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-6 pb-2 border-b-2 border-gold-600">
                      Personal Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="md:col-span-2">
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
                          placeholder="Enter your full name as per documents"
                        />
                      </div>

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
                          placeholder="your.email@example.com"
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

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Date of Birth *
                        </label>
                        <input 
                          type="date" 
                          name="dateOfBirth"
                          required
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Gender *
                        </label>
                        <select 
                          name="gender"
                          required
                          value={formData.gender}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Current Address *
                        </label>
                        <textarea 
                          name="currentAddress"
                          required
                          rows="2"
                          value={formData.currentAddress}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors resize-none"
                          placeholder="Enter your current residential address"
                        ></textarea>
                      </div>

                      <div className="md:col-span-2">
                        <div className="flex items-center mb-2">
                          <input 
                            type="checkbox" 
                            id="sameAddress"
                            checked={sameAddress}
                            onChange={handleAddressCheckbox}
                            className="mr-2"
                          />
                          <label htmlFor="sameAddress" className="text-sm text-charcoal-600">
                            Permanent address is same as current address
                          </label>
                        </div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Permanent Address *
                        </label>
                        <textarea 
                          name="permanentAddress"
                          required
                          rows="2"
                          value={formData.permanentAddress}
                          onChange={handleChange}
                          disabled={sameAddress}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors resize-none disabled:bg-gray-100"
                          placeholder="Enter your permanent address"
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  {/* Academic Information */}
                  <div>
                    <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-6 pb-2 border-b-2 border-burgundy-500">
                      Academic Qualifications
                    </h3>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Current Law School/College/University *
                        </label>
                        <input 
                          type="text" 
                          name="currentInstitution"
                          required
                          value={formData.currentInstitution}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="University/College Name"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Institution Address
                        </label>
                        <input 
                          type="text" 
                          name="institutionAddress"
                          value={formData.institutionAddress}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="City, State"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Degree/Course *
                        </label>
                        <select 
                          name="degree"
                          required
                          value={formData.degree}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        >
                          <option value="">Select Degree</option>
                          <option value="BA LLB">B.A. LL.B (5 Year)</option>
                          <option value="BBA LLB">B.B.A. LL.B (5 Year)</option>
                          <option value="BCom LLB">B.Com. LL.B (5 Year)</option>
                          <option value="LLB">LL.B (3 Year)</option>
                          <option value="LLM">LL.M</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Current Year *
                        </label>
                        <select 
                          name="currentYear"
                          required
                          value={formData.currentYear}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        >
                          <option value="">Select Year</option>
                          <option value="1st">1st Year</option>
                          <option value="2nd">2nd Year</option>
                          <option value="3rd">3rd Year</option>
                          <option value="4th">4th Year</option>
                          <option value="5th">5th Year</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Expected Graduation Date *
                        </label>
                        <input 
                          type="month" 
                          name="expectedGraduation"
                          required
                          value={formData.expectedGraduation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          CGPA/Percentage *
                        </label>
                        <input 
                          type="text" 
                          name="cgpa"
                          required
                          value={formData.cgpa}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="8.5 CGPA or 85%"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Is your institution recognized by Bar Council of India? *
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center">
                            <input 
                              type="radio" 
                              name="barCouncilRecognized"
                              value="yes"
                              required
                              checked={formData.barCouncilRecognized === 'yes'}
                              onChange={handleChange}
                              className="mr-2"
                            />
                            <span className="text-sm text-charcoal-900">Yes</span>
                          </label>
                          <label className="flex items-center">
                            <input 
                              type="radio" 
                              name="barCouncilRecognized"
                              value="no"
                              required
                              checked={formData.barCouncilRecognized === 'no'}
                              onChange={handleChange}
                              className="mr-2"
                            />
                            <span className="text-sm text-charcoal-900">No</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Internship Details */}
                  <div>
                    <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-6 pb-2 border-b-2 border-bronze-500">
                      Internship Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Preferred Duration *
                        </label>
                        <select 
                          name="preferredDuration"
                          required
                          value={formData.preferredDuration}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        >
                          <option value="">Select Duration</option>
                          <option value="1-month">1 Month</option>
                          <option value="2-months">2 Months</option>
                          <option value="3-months">3 Months</option>
                          <option value="6-months">6 Months</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Preferred Start Date *
                        </label>
                        <input 
                          type="date" 
                          name="preferredStartDate"
                          required
                          value={formData.preferredStartDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Area of Interest *
                        </label>
                        <select 
                          name="areaOfInterest"
                          required
                          value={formData.areaOfInterest}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        >
                          <option value="">Select Area of Interest</option>
                          <option value="criminal-defense">Criminal Defense</option>
                          <option value="ibc-insolvency">IBC & Insolvency</option>
                          <option value="rera">RERA Matters</option>
                          <option value="corporate-law">Corporate Law</option>
                          <option value="civil-litigation">Civil Litigation</option>
                          <option value="family-law">Family Law</option>
                          <option value="property-law">Property Law</option>
                          <option value="general">General Practice</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Have you completed any previous internship? *
                        </label>
                        <div className="flex gap-6 mb-3">
                          <label className="flex items-center">
                            <input 
                              type="radio" 
                              name="previousInternship"
                              value="yes"
                              required
                              checked={formData.previousInternship === 'yes'}
                              onChange={handleChange}
                              className="mr-2"
                            />
                            <span className="text-sm text-charcoal-900">Yes</span>
                          </label>
                          <label className="flex items-center">
                            <input 
                              type="radio" 
                              name="previousInternship"
                              value="no"
                              required
                              checked={formData.previousInternship === 'no'}
                              onChange={handleChange}
                              className="mr-2"
                            />
                            <span className="text-sm text-charcoal-900">No</span>
                          </label>
                        </div>
                        {formData.previousInternship === 'yes' && (
                          <textarea 
                            name="previousInternshipDetails"
                            rows="3"
                            value={formData.previousInternshipDetails}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors resize-none"
                            placeholder="Please provide details of your previous internship(s) - Organization name, duration, work done..."
                          ></textarea>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Availability (Days per week) *
                        </label>
                        <select 
                          name="availability"
                          required
                          value={formData.availability}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                        >
                          <option value="">Select Availability</option>
                          <option value="5-days">5 Days (Mon-Fri)</option>
                          <option value="6-days">6 Days (Mon-Sat)</option>
                          <option value="flexible">Flexible</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div>
                    <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-6 pb-2 border-b-2 border-gold-600">
                      Additional Information
                    </h3>
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Skills & Competencies
                        </label>
                        <textarea 
                          name="skills"
                          rows="3"
                          value={formData.skills}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors resize-none"
                          placeholder="Legal research, drafting, communication skills, computer proficiency, etc."
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Languages Known *
                        </label>
                        <input 
                          type="text" 
                          name="languages"
                          required
                          value={formData.languages}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="e.g., English, Hindi, Punjabi"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Why do you want to intern with Office of Viren Sibal? *
                        </label>
                        <textarea 
                          name="motivation"
                          rows="5"
                          required
                          value={formData.motivation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors resize-none"
                          placeholder="Share your motivation, learning objectives, and what you hope to gain from this internship..."
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  {/* References */}
                  <div>
                    <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-6 pb-2 border-b-2 border-burgundy-500">
                      Academic Reference (Optional)
                    </h3>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Reference Name
                        </label>
                        <input 
                          type="text" 
                          name="referenceName"
                          value={formData.referenceName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="Professor/Dean Name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Designation
                        </label>
                        <input 
                          type="text" 
                          name="referenceDesignation"
                          value={formData.referenceDesignation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="Professor/Associate Dean"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Contact Number
                        </label>
                        <input 
                          type="tel" 
                          name="referenceContact"
                          value={formData.referenceContact}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="+91 98765 43210"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-charcoal-900 mb-2">
                          Email Address
                        </label>
                        <input 
                          type="email" 
                          name="referenceEmail"
                          value={formData.referenceEmail}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-charcoal-900/20 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600 transition-colors"
                          placeholder="reference@university.edu"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Declaration */}
                  <div className="bg-white p-6 border-l-4 border-gold-600">
                    <label className="flex items-start">
                      <input 
                        type="checkbox" 
                        required
                        className="mt-1 mr-3"
                      />
                      <span className="text-sm text-charcoal-700">
                        I hereby declare that all the information provided above is true and accurate to the best of my knowledge. 
                        I understand that any false information may result in disqualification from the internship program.
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6">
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
                          Submitting Application...
                        </span>
                      ) : (
                        'Submit Application'
                      )}
                    </button>
                    {!isSubmitting && (
                      <p className="text-xs text-charcoal-600 text-center mt-4">
                        We'll review your application and get back to you within 7-10 business days.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-charcoal-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-white mb-4">
                What You'll <span className="text-gold-500">Gain</span>
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto">
                Our comprehensive internship program offers invaluable experience
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Hands-on Experience',
                  description: 'Work on real cases across criminal, corporate, and civil matters',
                  color: 'gold'
                },
                {
                  title: 'Court Exposure',
                  description: 'Observe and participate in court proceedings at various levels',
                  color: 'burgundy'
                },
                {
                  title: 'Legal Research & Drafting',
                  description: 'Develop essential skills in legal research, writing, and documentation',
                  color: 'bronze'
                },
                {
                  title: 'Mentorship',
                  description: 'Learn directly from experienced advocates and legal professionals',
                  color: 'gold'
                },
                {
                  title: 'Networking',
                  description: 'Build connections with legal professionals and fellow interns',
                  color: 'burgundy'
                },
                {
                  title: 'Certificate',
                  description: 'Receive completion certificate upon successful internship',
                  color: 'bronze'
                },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`bg-white/5 p-6 border-l-4 ${
                    benefit.color === 'gold' ? 'border-gold-600' : 
                    benefit.color === 'burgundy' ? 'border-burgundy-500' : 
                    'border-bronze-500'
                  } backdrop-blur-sm hover:bg-white/10 transition-all`}
                >
                  <h3 className={`text-lg font-serif font-bold mb-2 ${
                    benefit.color === 'gold' ? 'text-gold-500' : 
                    benefit.color === 'burgundy' ? 'text-burgundy-400' : 
                    'text-bronze-400'
                  }`}>
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-white/70">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
