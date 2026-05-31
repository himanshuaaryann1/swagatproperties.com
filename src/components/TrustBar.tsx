import { motion } from 'framer-motion';
import { Shield, Award, Clock, ThumbsUp } from 'lucide-react';

const trusts = [
  { icon: Award, label: '20+ Years', sublabel: 'Industry Experience' },
  { icon: Shield, label: 'Transparent', sublabel: 'Verified Transactions' },
  { icon: ThumbsUp, label: '1000+ Clients', sublabel: 'Satisfied Customers' },
  { icon: Clock, label: 'Fast Response', sublabel: 'Within 30 Minutes' },
];

export default function TrustBar() {
  return (
    <div className="bg-white border-y border-gray-100 shadow-sm relative z-10 -mt-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0">
          {trusts.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex items-center gap-3 px-4 md:px-6 ${
                i < trusts.length - 1 ? 'md:border-r md:border-gray-200' : ''
              } justify-center md:justify-start`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#C9A84C]/20 flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-[#C9A84C]" />
              </div>
              <div>
                <div className="font-playfair font-bold text-[#0D1B3E] text-sm leading-tight">{item.label}</div>
                <div className="font-inter text-gray-400 text-xs">{item.sublabel}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
