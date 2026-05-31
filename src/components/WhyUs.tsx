import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Clock,
  Star,
  Shield,
  Users,
  Network,
  Layers,
  Zap,
  Award,
} from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: '20+ Years Experience',
    desc: 'Two decades of deep real estate expertise across Navi Mumbai\'s most dynamic markets.',
    number: '01',
  },
  {
    icon: Star,
    title: 'Trusted Local Market Expertise',
    desc: 'Unmatched knowledge of Navi Mumbai neighborhoods, pricing trends, and growth zones.',
    number: '02',
  },
  {
    icon: Shield,
    title: 'Transparent Transactions',
    desc: 'We prioritize honesty and clarity in every deal, ensuring your peace of mind always.',
    number: '03',
  },
  {
    icon: Users,
    title: 'Personalized Service',
    desc: 'Every client receives dedicated attention and custom solutions tailored to their needs.',
    number: '04',
  },
  {
    icon: Network,
    title: 'Strong Builder Network',
    desc: 'Exclusive tie-ups with 50+ reputed builders for access to the best projects and pricing.',
    number: '05',
  },
  {
    icon: Layers,
    title: 'End-to-End Assistance',
    desc: 'From property search to final registration, we guide you through every single step.',
    number: '06',
  },
  {
    icon: Zap,
    title: 'Fast Response Time',
    desc: 'We value your time. Expect prompt responses, quick site visits, and efficient follow-ups.',
    number: '07',
  },
  {
    icon: Clock,
    title: 'Professional Guidance',
    desc: 'Expert advice at every stage to help you make smart, well-informed property decisions.',
    number: '08',
  },
];

export default function WhyUs() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="why-us" className="py-24 bg-[#0D1B3E] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #C9A84C 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Glow effects */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#C9A84C]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span className="font-inter text-[#C9A84C] font-semibold text-sm tracking-widest uppercase">
              Why Choose Us
            </span>
            <div className="section-divider" />
          </div>
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-white mb-5">
            The{' '}
            <span className="text-[#C9A84C] italic">Swagat</span>{' '}
            Advantage
          </h2>
          <p className="font-inter text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            20 years of trust, expertise, and unwavering commitment to our clients.
            Here's why thousands choose Swagat Properties.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#C9A84C]/40 transition-all duration-400 cursor-default"
            >
              {/* Number */}
              <div className="absolute top-4 right-4 font-playfair font-bold text-5xl text-white/5 group-hover:text-[#C9A84C]/10 transition-colors leading-none">
                {reason.number}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center mb-4 group-hover:bg-[#C9A84C]/20 transition-colors">
                <reason.icon size={22} className="text-[#C9A84C]" />
              </div>

              {/* Title */}
              <h3 className="font-playfair font-bold text-white text-base mb-2 group-hover:text-[#C9A84C] transition-colors">
                {reason.title}
              </h3>

              {/* Desc */}
              <p className="font-inter text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                {reason.desc}
              </p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 rounded-2xl border border-[#C9A84C]/30 bg-gradient-to-r from-[#C9A84C]/10 via-[#C9A84C]/5 to-[#C9A84C]/10 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
        >
          <div>
            <h3 className="font-playfair font-bold text-white text-2xl md:text-3xl mb-2">
              Ready to Find Your Dream Property?
            </h3>
            <p className="font-inter text-white/60 text-base">
              Let our experts help you navigate Navi Mumbai's real estate market with confidence.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a href="tel:+919004099356" className="btn-primary flex items-center gap-2 whitespace-nowrap">
              📞 Call Now
            </a>
            <a
              href="https://wa.me/919004099356"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn text-white font-inter font-bold py-3.5 px-6 rounded text-sm uppercase tracking-wide flex items-center gap-2 whitespace-nowrap justify-center"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
