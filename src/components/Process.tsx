import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  MessageCircle,
  Search,
  MapPin,
  FileText,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Free Consultation',
    desc: 'Share your requirements, budget, and preferences with our expert consultants. We listen carefully to understand your vision and goals.',
    duration: 'Day 1',
  },
  {
    number: '02',
    icon: Search,
    title: 'Property Selection',
    desc: 'Based on your needs, we curate a personalized list of properties matching your criteria from our extensive portfolio.',
    duration: 'Day 2–5',
  },
  {
    number: '03',
    icon: MapPin,
    title: 'Site Visit',
    desc: 'We arrange guided site visits to shortlisted properties, giving you a real experience of the space, amenities, and location.',
    duration: 'Day 3–7',
  },
  {
    number: '04',
    icon: FileText,
    title: 'Documentation',
    desc: 'Our team handles all paperwork, legal checks, agreement drafting, and compliance ensuring a completely hassle-free process.',
    duration: 'Day 7–20',
  },
  {
    number: '05',
    icon: CheckCircle,
    title: 'Deal Closure',
    desc: 'Seamless deal finalization, registration, and handover. We stay with you until you get the keys to your dream property.',
    duration: 'Day 20–30',
  },
];

export default function Process() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span className="font-inter text-[#C9A84C] font-semibold text-sm tracking-widest uppercase">
              Our Process
            </span>
            <div className="section-divider" />
          </div>
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-[#0D1B3E] mb-5">
            Simple,{' '}
            <span className="text-[#C9A84C] italic">Transparent</span>{' '}
            Process
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            We've refined our process over 20 years to make your property journey
            smooth, stress-free, and successful.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          ref={ref}
          className="relative"
        >
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" style={{ top: '3rem' }} />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Number + Icon */}
                <div className="relative mb-6">
                  {/* Outer ring */}
                  <div className="w-24 h-24 rounded-full border-2 border-[#C9A84C]/20 flex items-center justify-center bg-white shadow-lg group-hover:border-[#C9A84C] transition-all duration-400 group-hover:shadow-xl">
                    {/* Inner circle */}
                    <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <step.icon size={26} className="text-[#0D1B3E]" />
                    </div>
                  </div>

                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-[#0D1B3E] rounded-full flex items-center justify-center">
                    <span className="font-inter text-[10px] font-bold text-[#C9A84C]">{step.number}</span>
                  </div>
                </div>

                {/* Duration */}
                <div className="font-inter text-[#C9A84C] text-xs font-semibold tracking-wider uppercase mb-2">
                  {step.duration}
                </div>

                {/* Title */}
                <h3 className="font-playfair font-bold text-[#0D1B3E] text-lg mb-3 group-hover:text-[#C9A84C] transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-inter text-gray-500 text-sm leading-relaxed">
                  {step.desc}
                </p>

                {/* Arrow (between steps) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-10 -right-5 items-center justify-center z-10">
                    <ArrowRight size={16} className="text-[#C9A84C]/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#FAF8F4] border border-[#C9A84C]/20 rounded-2xl px-8 py-6">
            <div className="text-left">
              <div className="font-playfair font-bold text-[#0D1B3E] text-xl">Start Your Journey Today</div>
              <div className="font-inter text-gray-500 text-sm mt-1">Book a free consultation with our expert team</div>
            </div>
            <a href="tel:+919004099356" className="btn-primary flex items-center gap-2 whitespace-nowrap shrink-0">
              📞 +91 90040 99356
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
