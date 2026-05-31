import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Building2,
  Key,
  TrendingUp,
  FileText,
  MessageSquare,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Property Sales',
    desc: 'Find the ideal residential or commercial property that perfectly matches your budget, lifestyle, and investment goals with our curated portfolio.',
    tags: ['Residential', 'Commercial', 'Premium'],
    color: 'from-blue-50 to-indigo-50',
    iconBg: '#0D1B3E',
  },
  {
    icon: Key,
    title: 'New Project Booking',
    desc: 'Access top builder projects and pre-launch opportunities with expert guidance to help you invest early and maximize your returns.',
    tags: ['Pre-Launch', 'New Projects', 'Exclusive'],
    color: 'from-amber-50 to-yellow-50',
    iconBg: '#C9A84C',
    featured: true,
  },
  {
    icon: TrendingUp,
    title: 'Property Resale',
    desc: 'Get the best market value for your property with our strategic marketing approach, extensive buyer network, and negotiation expertise.',
    tags: ['Best Price', 'Quick Sale', 'Wide Network'],
    color: 'from-green-50 to-emerald-50',
    iconBg: '#0D1B3E',
  },
  {
    icon: BarChart3,
    title: 'Investment Advisory',
    desc: 'Identify high-growth investment opportunities in Navi Mumbai\'s dynamic real estate market with data-driven insights and expert analysis.',
    tags: ['ROI Analysis', 'Market Trends', 'Portfolio'],
    color: 'from-purple-50 to-violet-50',
    iconBg: '#C9A84C',
  },
  {
    icon: FileText,
    title: 'Documentation Assistance',
    desc: 'Comprehensive support with all legal and property documentation including agreements, registrations, and compliance requirements.',
    tags: ['Legal', 'Registration', 'Compliance'],
    color: 'from-rose-50 to-pink-50',
    iconBg: '#0D1B3E',
  },
  {
    icon: MessageSquare,
    title: 'Property Consultation',
    desc: 'Personalized one-on-one consultations tailored to your unique goals, preferences, and financial objectives for smarter real estate decisions.',
    tags: ['Personalized', 'Free Advice', 'Expert'],
    color: 'from-teal-50 to-cyan-50',
    iconBg: '#C9A84C',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="services" className="py-24 bg-[#FAF8F4] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-[#C9A84C]/5 rounded-full -translate-x-1/2" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-[#0D1B3E]/5 rounded-full translate-x-1/2" />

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
              Our Services
            </span>
            <div className="section-divider" />
          </div>
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-[#0D1B3E] mb-5">
            Comprehensive Real Estate{' '}
            <span className="text-[#C9A84C] italic">Solutions</span>
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            From finding your dream home to maximizing your investment returns, we offer
            end-to-end property services tailored to your unique needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className={`relative bg-white rounded-2xl p-7 shadow-md card-hover border border-transparent hover:border-[#C9A84C]/30 group cursor-pointer ${
                service.featured ? 'ring-2 ring-[#C9A84C]/40' : ''
              }`}
            >
              {service.featured && (
                <div className="absolute top-4 right-4 bg-[#C9A84C] text-[#0D1B3E] text-[10px] font-bold font-inter uppercase tracking-wider px-2.5 py-1 rounded-full">
                  Popular
                </div>
              )}

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: service.iconBg }}
              >
                <service.icon size={24} className="text-[#C9A84C]" />
              </div>

              {/* Content */}
              <h3 className="font-playfair font-bold text-xl text-[#0D1B3E] mb-3 group-hover:text-[#C9A84C] transition-colors">
                {service.title}
              </h3>
              <p className="font-inter text-gray-500 text-sm leading-relaxed mb-5">
                {service.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {service.tags.map((tag, ti) => (
                  <span
                    key={ti}
                    className="font-inter text-xs font-medium bg-[#FAF8F4] text-gray-600 border border-gray-200 px-3 py-1 rounded-full group-hover:border-[#C9A84C]/40 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <a
                href="tel:+919004099356"
                className="inline-flex items-center gap-2 text-[#C9A84C] font-inter font-semibold text-sm group-hover:gap-3 transition-all duration-300"
              >
                Learn More <ArrowRight size={15} />
              </a>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="font-inter text-gray-500 mb-5">
            Not sure which service is right for you?
          </p>
          <a href="tel:+919004099356" className="btn-primary inline-flex items-center gap-2">
            Talk to Our Expert Today
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
