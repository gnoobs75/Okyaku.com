import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#ai', label: 'AI Suite' },
  { href: '#comparison', label: 'Compare' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <svg viewBox="0 0 60 60" className="w-10 h-10">
              <circle cx="30" cy="30" r="25" fill="none" stroke="#2D2D2D" strokeWidth="5"/>
              <path d="M30 5 L40 30 L30 25 L20 30 Z" fill="url(#navGradient)"/>
              <circle cx="30" cy="30" r="6" fill="#2D2D2D"/>
              <defs>
                <linearGradient id="navGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF4D4D"/>
                  <stop offset="100%" stopColor="#E63232"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="text-2xl font-bold text-okyaku-dark">kyaku</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-okyaku-gray hover:text-okyaku-dark font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/gnoobs75/Okyaku"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-6 !py-3 !text-base"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-okyaku-dark"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-okyaku-gray hover:text-okyaku-dark font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://github.com/gnoobs75/Okyaku"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full !py-3"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
