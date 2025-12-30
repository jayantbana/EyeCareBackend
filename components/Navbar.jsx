'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 z-50">
              <div className="w-8 h-8 bg-gold-600"></div>
              <span className="text-sm sm:text-base font-semibold text-charcoal-900">
                Office of Viren Sibal
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-sm text-charcoal-600 hover:text-gold-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="/#about" className="text-sm text-charcoal-600 hover:text-gold-600 font-medium transition-colors">
                About
              </Link>
              <Link href="/team" className="text-sm text-charcoal-600 hover:text-gold-600 font-medium transition-colors">
                Team
              </Link>
              <Link href="/#services" className="text-sm text-charcoal-600 hover:text-gold-600 font-medium transition-colors">
                Services
              </Link>
              <Link href="/internship" className="text-sm text-charcoal-600 hover:text-gold-600 font-medium transition-colors">
                Internship
              </Link>
              <Link href="/#contact" className="text-sm text-charcoal-600 hover:text-gold-600 font-medium transition-colors">
                Contact
              </Link>
              <button className="px-5 py-2 bg-gold-600 text-white text-sm font-medium hover:bg-gold-700 transition-all">
                Consult Now
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden z-50 w-10 h-10 flex flex-col items-center justify-center space-y-1.5"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 bg-charcoal-900 transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-charcoal-900 transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-charcoal-900 transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              ></span>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-charcoal-900/80 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-white z-40 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full pt-20 px-6">
                {/* Menu Items */}
                <nav className="flex flex-col space-y-1">
                  <Link
                    href="/"
                    onClick={closeMenu}
                    className="px-4 py-3 text-base font-medium text-charcoal-900 hover:bg-gold-600/10 hover:text-gold-600 transition-all border-l-4 border-transparent hover:border-gold-600"
                  >
                    Home
                  </Link>
                  <Link
                    href="/#about"
                    onClick={closeMenu}
                    className="px-4 py-3 text-base font-medium text-charcoal-900 hover:bg-gold-600/10 hover:text-gold-600 transition-all border-l-4 border-transparent hover:border-gold-600"
                  >
                    About
                  </Link>
                  <Link
                    href="/team"
                    onClick={closeMenu}
                    className="px-4 py-3 text-base font-medium text-charcoal-900 hover:bg-gold-600/10 hover:text-gold-600 transition-all border-l-4 border-transparent hover:border-gold-600"
                  >
                    Team
                  </Link>
                  <Link
                    href="/#services"
                    onClick={closeMenu}
                    className="px-4 py-3 text-base font-medium text-charcoal-900 hover:bg-gold-600/10 hover:text-gold-600 transition-all border-l-4 border-transparent hover:border-gold-600"
                  >
                    Services
                  </Link>
                  <Link
                    href="/internship"
                    onClick={closeMenu}
                    className="px-4 py-3 text-base font-medium text-charcoal-900 hover:bg-gold-600/10 hover:text-gold-600 transition-all border-l-4 border-transparent hover:border-gold-600"
                  >
                    Internship
                  </Link>
                  <Link
                    href="/#contact"
                    onClick={closeMenu}
                    className="px-4 py-3 text-base font-medium text-charcoal-900 hover:bg-gold-600/10 hover:text-gold-600 transition-all border-l-4 border-transparent hover:border-gold-600"
                  >
                    Contact
                  </Link>
                </nav>

                {/* CTA Button */}
                <div className="mt-8 px-4">
                  <button
                    onClick={closeMenu}
                    className="w-full px-6 py-3 bg-gold-600 text-white text-sm font-semibold hover:bg-gold-700 transition-all shadow-lg"
                  >
                    Schedule Consultation
                  </button>
                </div>

                {/* Contact Info */}
                <div className="mt-auto pb-8 px-4 pt-8 border-t border-charcoal-900/10">
                  <p className="text-xs text-charcoal-600 mb-2 font-semibold">Contact Us</p>
                  <p className="text-xs text-charcoal-500">+91 96464 62270</p>
                  <p className="text-xs text-charcoal-500">Chandigarh, India</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
