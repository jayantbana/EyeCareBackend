'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Column */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gold-600"></div>
              <span className="text-lg font-semibold">Office of Viren Sibal</span>
            </div>
            <p className="text-sm text-white/70 mb-6 leading-relaxed">
              Result-oriented legal excellence with traditional values and modern approach. 
              Trusted legal representation since 2009.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex items-center space-x-3">
              {/* Phone */}
              <a 
                href="tel:+919646462270"
                className="social-icon w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-gold-600 transition-all duration-300 group"
                aria-label="Call Us"
              >
                <svg 
                  className="w-5 h-5 text-white group-hover:text-charcoal-900 transition-colors duration-300" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                </svg>
              </a>

              {/* Email */}
              <a 
                href="mailto:office@virensibal.com"
                className="social-icon w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-gold-600 transition-all duration-300 group"
                aria-label="Email Us"
              >
                <svg 
                  className="w-5 h-5 text-white group-hover:text-charcoal-900 transition-colors duration-300" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/919646462270"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-green-600 transition-all duration-300 group"
                aria-label="WhatsApp"
              >
                <svg 
                  className="w-5 h-5 text-white group-hover:text-charcoal-900 transition-colors duration-300" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a 
                href="https://linkedin.com/in/virensibal"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-all duration-300 group"
                aria-label="LinkedIn"
              >
                <svg 
                  className="w-5 h-5 text-white group-hover:text-charcoal-900 transition-colors duration-300" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* Twitter/X */}
              <a 
                href="https://twitter.com/virensibal"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-black transition-all duration-300 group"
                aria-label="Twitter"
              >
                <svg 
                  className="w-4 h-4 text-white group-hover:text-white transition-colors duration-300" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4 text-gold-500">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/internship" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  Internship
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4 text-gold-500">Practice Areas</h3>
            <ul className="space-y-2">
              <li className="text-sm text-white/70">Criminal Defense</li>
              <li className="text-sm text-white/70">IBC & Insolvency</li>
              <li className="text-sm text-white/70">RERA Matters</li>
              <li className="text-sm text-white/70">Corporate Law</li>
              <li className="text-sm text-white/70">Civil Litigation</li>
              <li className="text-sm text-white/70">Family Law</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4 text-gold-500">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-white/70">
                  Sector 16 A, Chandigarh<br />160015, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919646462270" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  +91 96464 62270
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:office@virensibal.com" className="text-sm text-white/70 hover:text-gold-500 transition-colors">
                  office@virensibal.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-white/50 text-center md:text-left">
              © {new Date().getFullYear()} Office of Viren Sibal. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="/privacy" className="text-sm text-white/50 hover:text-gold-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-white/50 hover:text-gold-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="/disclaimer" className="text-sm text-white/50 hover:text-gold-500 transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
