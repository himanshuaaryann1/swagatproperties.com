import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-16 bg-[#0D1B3E] relative overflow-hidden">
      {/* Decorative gold circles */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#C9A84C]/5 rounded-full -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-[#C9A84C]/5 rounded-full translate-y-1/2" />
      
      {/* Gold top border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            <div className="font-inter text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-3">
              Free Consultation Available
            </div>
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-white mb-3">
              Have a Property in Mind?
            </h2>
            <p className="font-inter text-white/60 text-base max-w-lg leading-relaxed">
              Talk to our experts today and get personalized advice on buying, selling,
              or investing in Navi Mumbai real estate. No obligation, no fees.
            </p>
          </motion.div>

          {/* Right: Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 shrink-0"
          >
            <a
              href="tel:+919004099356"
              className="btn-primary flex items-center justify-center gap-2.5 py-4 px-8 shadow-xl shadow-[#C9A84C]/20"
            >
              <Phone size={18} />
              Call +91 90040 99356
            </a>
            <a
              href="https://wa.me/919004099356?text=Hello%20Swagat%20Properties%2C%20I%20need%20a%20free%20property%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn text-white font-inter font-bold py-4 px-8 rounded flex items-center justify-center gap-2.5 text-sm uppercase tracking-wide shadow-xl"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
            <a
              href="https://g.co/kgs/uwxD3X7"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center justify-center gap-2.5 py-4 px-6"
            >
              <MapPin size={18} />
              Visit Office
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
