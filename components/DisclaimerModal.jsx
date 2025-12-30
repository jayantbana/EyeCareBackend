'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has already accepted disclaimer
    const hasAccepted = localStorage.getItem('disclaimerAccepted');
    if (!hasAccepted) {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('disclaimerAccepted', 'true');
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-[100]"
            onClick={handleAccept}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-white border-2 sm:border-4 border-gold-600 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={handleAccept}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 flex items-center justify-center bg-charcoal-900 text-white hover:bg-charcoal-800 transition-colors z-10"
                aria-label="Close"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-center mb-4 sm:mb-6 text-gold-600 pr-8">
                  DISCLAIMER & CONFIRMATION
                </h2>

                <div className="mb-6 sm:mb-8">
                  <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-4 sm:mb-6 text-center">
                    Under the rules of the Bar Council of India, the office is prohibited from soliciting work or advertising. 
                    By clicking, "I Agree" below, the user acknowledges that:
                  </p>

                  <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-gold-600 mt-2 mr-3 sm:mr-4 flex-shrink-0"></div>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        There has been no advertisement, personal communication, solicitation, invitation or inducement of any sort 
                        whatsoever from the office or any of its members to solicit any work or advertise through this website
                      </p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-gold-600 mt-2 mr-3 sm:mr-4 flex-shrink-0"></div>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        The purpose of this website is to provide the user with information about the Firm, its practice areas, 
                        its advocates and solicitors;
                      </p>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-gold-600 mt-2 mr-3 sm:mr-4 flex-shrink-0"></div>
                      <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                        The user wishes to gain more information about the Firm for his/her own information.
                      </p>
                    </li>
                  </ul>

                  <div className="bg-cream p-4 sm:p-6 border-l-4 border-burgundy-500 mb-4 sm:mb-6">
                    <p className="text-xs text-charcoal-600 leading-relaxed">
                      <strong>Important:</strong> The information provided on this website does not constitute legal advice. 
                      Please seek independent legal counsel for specific legal matters. This website is governed by the rules 
                      and regulations of the Bar Council of India.
                    </p>
                  </div>
                </div>

                {/* Accept Button */}
                <button
                  onClick={handleAccept}
                  className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-gold-600 text-white font-semibold text-sm sm:text-base hover:bg-gold-700 transition-all shadow-lg hover:shadow-xl"
                >
                  I Agree
                </button>

                <p className="text-xs text-charcoal-500 text-center mt-3 sm:mt-4">
                  By clicking "I Agree", you confirm that you have read and understood the above disclaimer.
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
