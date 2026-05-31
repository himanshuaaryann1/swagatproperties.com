import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, Home } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveLink(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'backdrop-blur-nav bg-white/95 shadow-lg border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        {/* Top Bar */}
        <div className={`transition-all duration-300 ${scrolled ? 'hidden' : 'block'} bg-[#0D1B3E] py-2`}>
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs text-white/80 font-inter">
            <span>📍 Sector 14, Sanpada, Navi Mumbai – 400705</span>
            <a href="tel:+919004099356" className="flex items-center gap-1.5 text-[#C9A84C] hover:text-[#E8C96B] font-medium transition-colors">
              <Phone size={12} />
              +91 90040 99356
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => handleNavClick('#home')}
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center gold-gradient shadow-md">
                <Home size={20} className="text-[#0D1B3E]" />
              </div>
              <div>
                <div className={`font-playfair font-bold text-lg leading-tight tracking-wide ${scrolled ? 'text-[#0D1B3E]' : 'text-white'}`}>
                  Swagat
                </div>
                <div className="text-[#C9A84C] text-[10px] font-inter font-semibold tracking-[3px] uppercase leading-none">
                  Properties
                </div>
              </div>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`nav-link font-inter text-sm font-medium tracking-wide transition-colors ${
                    scrolled
                      ? activeLink === link.href.replace('#', '')
                        ? 'text-[#C9A84C]'
                        : 'text-gray-700 hover:text-[#C9A84C]'
                      : activeLink === link.href.replace('#', '')
                      ? 'text-[#C9A84C]'
                      : 'text-white/90 hover:text-[#C9A84C]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+919004099356"
                className="flex items-center gap-2 btn-primary text-xs"
              >
                <Phone size={14} />
                Call Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-[#0D1B3E]' : 'text-white'
              }`}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#0D1B3E] lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center">
                  <Home size={18} className="text-[#0D1B3E]" />
                </div>
                <div>
                  <div className="font-playfair font-bold text-white text-lg">Swagat</div>
                  <div className="text-[#C9A84C] text-[9px] font-inter font-semibold tracking-[3px] uppercase">Properties</div>
                </div>
              </div>
              <button onClick={() => setMenuOpen(false)} className="text-white p-2">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-1 px-6 py-8 flex-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left py-4 text-white/80 hover:text-[#C9A84C] font-inter font-medium text-lg border-b border-white/10 transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
            <div className="px-6 pb-8 flex flex-col gap-3">
              <a
                href="tel:+919004099356"
                className="btn-primary flex items-center justify-center gap-2 text-center"
              >
                <Phone size={16} />
                Call +91 90040 99356
              </a>
              <a
                href="https://wa.me/919004099356"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn text-white font-inter font-bold py-3.5 px-6 rounded text-center text-sm uppercase tracking-wide flex items-center justify-center gap-2"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
