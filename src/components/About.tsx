import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { CheckCircle, Award, TrendingUp, Shield } from 'lucide-react';

const milestones = [
  { value: 20, suffix: '+', label: 'Years of Excellence' },
  { value: 1000, suffix: '+', label: 'Happy Clients' },
  { value: 500, suffix: '+', label: 'Properties Sold' },
  { value: 50, suffix: '+', label: 'Builder Tie-ups' },
];

const highlights = [
  'Expert guidance for first-time homebuyers',
  'Access to exclusive pre-launch projects',
  'Transparent & fair pricing always',
  'End-to-end support from search to registration',
  'Strong network of trusted builders & developers',
  'Post-sale documentation support',
];

const values = [
  { icon: Award, title: 'Excellence', desc: 'Two decades of award-winning service' },
  { icon: TrendingUp, title: 'Growth', desc: 'Helping clients build lasting wealth' },
  { icon: Shield, title: 'Trust', desc: 'Transparent and ethical dealings always' },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FAF8F4] -skew-x-6 transform origin-top-right opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Stats Row */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center bg-white rounded-2xl shadow-lg border border-gray-100 py-8 px-4 hover:border-[#C9A84C]/40 transition-all duration-300 hover:shadow-xl"
            >
              <div className="font-playfair font-bold text-4xl lg:text-5xl text-[#0D1B3E] mb-1">
                {statsInView ? (
                  <CountUp end={m.value} duration={2.5} suffix={m.suffix} />
                ) : (
                  '0'
                )}
              </div>
              <div className="font-inter text-gray-500 text-sm font-medium">{m.label}</div>
              <div className="w-8 h-0.5 bg-[#C9A84C] mx-auto mt-3 rounded-full" />
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image + Values */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/31684126/pexels-photo-31684126.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800"
                  alt="Swagat Properties - Mumbai Skyline"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B3E]/60 via-transparent to-transparent rounded-2xl" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-8 -right-6 bg-[#0D1B3E] text-white rounded-xl p-5 shadow-2xl"
              >
                <div className="font-playfair font-bold text-3xl text-[#C9A84C]">20+</div>
                <div className="font-inter text-xs text-white/80 tracking-wide mt-1">Years of<br />Excellence</div>
              </motion.div>

              {/* Top-left badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-5 -left-5 bg-[#C9A84C] text-[#0D1B3E] rounded-xl p-4 shadow-xl"
              >
                <Award size={28} />
                <div className="font-inter text-xs font-bold mt-1">TRUSTED</div>
              </motion.div>
            </div>

            {/* Value Pills */}
            <div className="mt-16 grid grid-cols-3 gap-3">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="bg-[#FAF8F4] rounded-xl p-4 text-center border border-[#C9A84C]/20 hover:border-[#C9A84C]/60 transition-colors"
                >
                  <div className="w-9 h-9 gold-gradient rounded-lg flex items-center justify-center mx-auto mb-2">
                    <v.icon size={16} className="text-[#0D1B3E]" />
                  </div>
                  <div className="font-playfair font-bold text-[#0D1B3E] text-sm">{v.title}</div>
                  <div className="font-inter text-gray-500 text-xs mt-0.5">{v.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="section-divider" />
              <span className="font-inter text-[#C9A84C] font-semibold text-sm tracking-widest uppercase">
                About Us
              </span>
            </div>

            <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-[#0D1B3E] mb-6 leading-tight">
              Your Trusted Real Estate Partner{' '}
              <span className="text-[#C9A84C] italic">Since 20 Years</span>
            </h2>

            <p className="font-inter text-gray-600 text-lg leading-relaxed mb-5">
              Swagat Properties has been serving Navi Mumbai homebuyers, investors, and property
              owners for over two decades. With extensive market knowledge and a commitment to
              transparent transactions, we help clients make confident real estate decisions.
            </p>

            <p className="font-inter text-gray-600 text-base leading-relaxed mb-8">
              Whether you're purchasing your dream home, investing in a new project, or looking for
              the right buyer for your property, our team provides professional guidance at every
              stage of your real estate journey.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <CheckCircle size={17} className="text-[#C9A84C] shrink-0 mt-0.5" />
                  <span className="font-inter text-gray-600 text-sm">{h}</span>
                </motion.div>
              ))}
            </div>

            {/* Owner Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center gap-5 bg-[#FAF8F4] border border-[#C9A84C]/20 rounded-xl p-5"
            >
              <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center text-[#0D1B3E] font-playfair font-bold text-xl shrink-0">
                VW
              </div>
              <div>
                <div className="font-playfair font-bold text-[#0D1B3E] text-lg">Mr. Vikas Waghule</div>
                <div className="font-inter text-[#C9A84C] text-sm font-semibold">Founder & Principal Consultant</div>
                <div className="font-inter text-gray-500 text-sm">20+ Years of Real Estate Expertise</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
