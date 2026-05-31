import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  Mail,
  Clock,
  Home,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

const services = [
  'Property Sales',
  'New Project Booking',
  'Property Resale',
  'Investment Advisory',
  'Documentation Assistance',
  'Property Consultation',
  'Commercial Properties',
];

const socialLinks = [
  { emoji: 'f', href: '#', label: 'Facebook', bg: '#1877F2' },
  { emoji: '📸', href: '#', label: 'Instagram', bg: '#E4405F' },
  { emoji: '▶', href: '#', label: 'YouTube', bg: '#FF0000' },
  { emoji: 'X', href: '#', label: 'Twitter', bg: '#1a1a2e' },
  { emoji: 'in', href: '#', label: 'LinkedIn', bg: '#0A66C2' },
];

const handleNavClick = (href: string) => {
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] relative overflow-hidden">
      {/* Top Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #C9A84C 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center shadow-lg">
                <Home size={22} className="text-[#0D1B3E]" />
              </div>
              <div>
                <div className="font-playfair font-bold text-2xl text-white">Swagat</div>
                <div className="text-[#C9A84C] text-[10px] font-inter font-semibold tracking-[3px] uppercase">Properties</div>
              </div>
            </div>

            <p className="font-inter text-white/50 text-sm leading-relaxed mb-6">
              Navi Mumbai's most trusted real estate consultancy with over 20 years of
              experience in delivering exceptional property solutions.
            </p>

            {/* Social */}
            <div className="mb-6">
              <div className="font-inter text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">
                Follow Us
              </div>
              <div className="flex gap-3 flex-wrap">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-[#C9A84C]/20 transition-all duration-300 text-xs font-bold font-inter"
                  >
                    {social.emoji}
                  </a>
                ))}
              </div>
            </div>

            {/* RERA Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-[#C9A84C]/20 rounded-lg px-4 py-2.5">
              <div className="w-5 h-5 gold-gradient rounded flex items-center justify-center shrink-0">
                <span className="text-[#0D1B3E] text-[8px] font-bold">✓</span>
              </div>
              <span className="font-inter text-white/60 text-xs">RERA Registered Consultancy</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-playfair font-bold text-white text-lg mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#C9A84C] rounded" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="group font-inter text-white/50 hover:text-[#C9A84C] text-sm transition-colors flex items-center gap-2"
                  >
                    <ArrowRight
                      size={13}
                      className="text-[#C9A84C]/40 group-hover:text-[#C9A84C] group-hover:translate-x-1 transition-all duration-200"
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-playfair font-bold text-white text-lg mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#C9A84C] rounded" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); handleNavClick('#services'); }}
                    className="group font-inter text-white/50 hover:text-[#C9A84C] text-sm transition-colors flex items-center gap-2"
                  >
                    <ArrowRight
                      size={13}
                      className="text-[#C9A84C]/40 group-hover:text-[#C9A84C] group-hover:translate-x-1 transition-all duration-200"
                    />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-playfair font-bold text-white text-lg mb-6 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#C9A84C] rounded" />
              Contact Us
            </h4>
            <ul className="space-y-5">
              <li className="flex gap-3">
                <MapPin size={16} className="text-[#C9A84C] shrink-0 mt-0.5" />
                <div>
                  <div className="font-inter text-white/70 text-sm leading-relaxed">
                    06, Guru Samruddhi Heights,<br />
                    Opp. Akshar One Tower, Plot No. 02,<br />
                    Sector 14, Sanpada,<br />
                    Navi Mumbai – 400705
                  </div>
                  <a
                    href="https://g.co/kgs/uwxD3X7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C9A84C] text-xs font-semibold mt-2 hover:underline"
                  >
                    Get Directions <ExternalLink size={11} />
                  </a>
                </div>
              </li>
              <li>
                <a
                  href="tel:+919004099356"
                  className="flex items-center gap-3 group"
                >
                  <Phone size={16} className="text-[#C9A84C] shrink-0" />
                  <span className="font-inter text-white/70 text-sm group-hover:text-[#C9A84C] transition-colors font-medium">
                    +91 90040 99356
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#C9A84C] shrink-0" />
                <span className="font-inter text-white/70 text-sm">
                  info@swagatproperties.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-[#C9A84C] shrink-0 mt-0.5" />
                <div className="font-inter text-white/70 text-sm">
                  <div>Mon – Sat: 9 AM – 7 PM</div>
                  <div className="text-white/40 text-xs mt-0.5">Sunday: By Appointment</div>
                </div>
              </li>
            </ul>

            {/* Map Preview */}
            <div className="mt-5 rounded-xl overflow-hidden h-28 border border-white/10">
              <iframe
                title="Swagat Properties Map"
                src="https://maps.google.com/maps?q=Guru+Samruddhi+Heights,+Sector+14,+Sanpada,+Navi+Mumbai,+400705&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-white/30 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Swagat Properties. All rights reserved. | Powered by trust & expertise.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-playfair text-center text-white/25 text-xs italic max-w-md"
          >
            "Swagat Properties – Delivering Trust, Value, and Real Estate Excellence for Over 20 Years."
          </motion.div>

          <div className="flex gap-5 text-white/30 text-xs font-inter">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white/60 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
