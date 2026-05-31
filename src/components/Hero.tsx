import { motion } from 'framer-motion';
import { Phone, Calendar, ChevronDown, Star, Award, Users } from 'lucide-react';

const stats = [
  { icon: Award, value: '20+', label: 'Years Experience' },
  { icon: Users, value: '1000+', label: 'Happy Clients' },
  { icon: Star, value: 'Sale • Booking • Resale', label: 'Our Services', isText: true },
];

export default function Hero() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollDown = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/37853138/pexels-photo-37853138.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
          alt="Navi Mumbai Skyline"
          className="w-full h-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />
        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Decorative gold lines */}
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-[#C9A84C]/30 to-transparent hidden xl:block" style={{ right: '15%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-[#C9A84C]/40 rounded-full px-5 py-2 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-white/90 font-inter text-sm font-medium tracking-wide">
              Navi Mumbai's Most Trusted Property Consultancy
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
          >
            20+ Years of{' '}
            <span className="text-[#C9A84C]">Trusted</span>{' '}
            Real Estate{' '}
            <span className="italic">Excellence</span>
            <br />
            <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white/90">
              in Navi Mumbai
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-inter text-white/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl"
          >
            Helping families and investors find the right property through expert guidance,
            transparent dealings, and unmatched local market knowledge.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="tel:+919004099356"
              className="btn-primary flex items-center justify-center gap-2.5 text-sm py-4 px-8 shadow-lg shadow-[#C9A84C]/30"
            >
              <Phone size={18} />
              Call Now – +91 90040 99356
            </a>
            <button
              onClick={scrollToContact}
              className="btn-secondary flex items-center justify-center gap-2.5 text-sm py-4 px-8"
            >
              <Calendar size={18} />
              Schedule Consultation
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center shrink-0">
                  <stat.icon size={18} className="text-[#0D1B3E]" />
                </div>
                <div>
                  <div className="font-playfair font-bold text-white text-xl leading-tight">
                    {stat.value}
                  </div>
                  <div className="font-inter text-white/70 text-xs tracking-wide">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-[#C9A84C] transition-colors group"
      >
        <span className="font-inter text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
