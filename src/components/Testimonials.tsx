import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    role: 'Homebuyer – 3 BHK, Kharghar',
    initials: 'RS',
    rating: 5,
    review:
      'Mr. Vikas and his team at Swagat Properties made our home-buying journey absolutely seamless. We were first-time buyers and had hundreds of questions. They patiently guided us through every step — from shortlisting properties to final registration. Their transparency in pricing and documentation was truly commendable. We got the best deal in our budget!',
    highlight: 'Transparent & Professional',
    color: '#0D1B3E',
  },
  {
    id: 2,
    name: 'Priya Deshmukh',
    role: 'Investor – Commercial Property, Sanpada',
    initials: 'PD',
    rating: 5,
    review:
      'I have been investing in real estate for 10 years, and Swagat Properties stands out for their deep market knowledge and honest advice. They helped me identify a high-growth commercial property in Sanpada at the right time. The returns have been excellent. Vikas ji\'s 20 years of experience truly shows in every interaction. Highly recommended for serious investors.',
    highlight: 'Excellent Market Knowledge',
    color: '#C9A84C',
  },
  {
    id: 3,
    name: 'Amit & Sunita Kulkarni',
    role: 'Buyers – 2 BHK, Vashi',
    initials: 'AK',
    rating: 5,
    review:
      'After struggling for months on our own, a friend recommended Swagat Properties. Within just 3 weeks, they helped us find the perfect 2 BHK in Vashi within our budget. What impressed us most was their response time — they replied within minutes and arranged site visits the very next day. Truly professional service. We couldn\'t be happier!',
    highlight: 'Fast & Reliable Service',
    color: '#0D1B3E',
  },
  {
    id: 4,
    name: 'Deepak Nair',
    role: 'Seller – Property Resale, Kharghar',
    initials: 'DN',
    rating: 5,
    review:
      'I was trying to sell my flat for 6 months without success. Swagat Properties took over and found a genuine buyer in just 45 days at a price better than what I was expecting. Their buyer network and marketing strategy were spot on. The documentation process was handled with zero errors and minimal stress. Outstanding support throughout!',
    highlight: 'Sold at Best Price',
    color: '#C9A84C',
  },
  {
    id: 5,
    name: 'Sneha Patil',
    role: 'Buyer – New Project Booking, Panvel',
    initials: 'SP',
    rating: 5,
    review:
      'Swagat Properties helped me book a flat in a premium new project in Panvel before the official launch. Their early access to builder tie-ups gave me a price advantage of nearly ₹8 lakhs compared to the public launch price. Their guidance on RERA compliance and builder credentials gave me complete confidence. A truly trustworthy team!',
    highlight: 'Early Access & Great Savings',
    color: '#0D1B3E',
  },
  {
    id: 6,
    name: 'Vikrant & Meera Joshi',
    role: 'Homebuyers – 3 BHK, Belapur',
    initials: 'VJ',
    rating: 5,
    review:
      'We relocated from Pune and had no contacts in Navi Mumbai. Swagat Properties took complete responsibility — from understanding our requirements to arranging 8 site visits in one weekend to handling all paperwork. Their honesty and patience were exceptional. They never pushed us to compromise and waited until we found exactly what we wanted. Truly reliable!',
    highlight: 'Trustworthy & Patient',
    color: '#C9A84C',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-[#FAF8F4] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A84C]/10 rounded-full translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0D1B3E]/5 rounded-full -translate-x-1/3 translate-y-1/3" />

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
              Testimonials
            </span>
            <div className="section-divider" />
          </div>
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-[#0D1B3E] mb-5">
            What Our{' '}
            <span className="text-[#C9A84C] italic">Clients Say</span>
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Over 1,000 happy clients trust Swagat Properties for their most important property decisions.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative mb-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-xl border border-[#C9A84C]/15 p-8 md:p-12 max-w-4xl mx-auto relative"
            >
              {/* Quote icon */}
              <Quote
                size={60}
                className="absolute top-8 right-8 text-[#C9A84C]/10"
                fill="currentColor"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                  <Star key={i} size={20} className="text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>

              {/* Highlight badge */}
              <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] font-inter text-xs font-bold px-4 py-1.5 rounded-full mb-5 tracking-wide uppercase">
                ✦ {testimonials[active].highlight}
              </div>

              {/* Review Text */}
              <p className="font-inter text-gray-600 text-lg leading-relaxed mb-8 relative z-10">
                "{testimonials[active].review}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-playfair font-bold text-xl shrink-0"
                  style={{ background: `linear-gradient(135deg, ${testimonials[active].color}, ${testimonials[active].color}CC)` }}
                >
                  {testimonials[active].initials}
                </div>
                <div>
                  <div className="font-playfair font-bold text-[#0D1B3E] text-lg">
                    {testimonials[active].name}
                  </div>
                  <div className="font-inter text-gray-400 text-sm">
                    {testimonials[active].role}
                  </div>
                </div>

                {/* Verified Badge */}
                <div className="ml-auto flex items-center gap-1.5 bg-green-50 text-green-600 font-inter text-xs font-semibold px-3 py-1.5 rounded-full border border-green-200">
                  <span>✓</span> Verified Client
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border-2 border-[#C9A84C] text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#0D1B3E] transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active
                      ? 'w-8 h-2.5 bg-[#C9A84C]'
                      : 'w-2.5 h-2.5 bg-gray-300 hover:bg-[#C9A84C]/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full border-2 border-[#C9A84C] text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#0D1B3E] transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Mini Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              onClick={() => setActive(i)}
              className={`testimonial-card rounded-xl p-4 text-left transition-all duration-300 cursor-pointer ${
                i === active
                  ? 'border-[#C9A84C] shadow-md ring-1 ring-[#C9A84C]/30'
                  : 'hover:border-[#C9A84C]/40 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-playfair font-bold text-xs shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-inter font-semibold text-[#0D1B3E] text-xs leading-tight">{t.name.split(' ')[0]}</div>
                </div>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star key={si} size={10} className="text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
