import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Bed, Bath, Square, MapPin, Phone, Tag, ArrowRight } from 'lucide-react';

const properties = [
  {
    id: 1,
    title: 'Premium 3 BHK Apartment',
    location: 'Kharghar, Navi Mumbai',
    price: '₹1.25 Cr',
    priceLabel: 'onwards',
    type: 'Residential',
    beds: 3,
    baths: 2,
    area: '1,250 sq.ft.',
    status: 'Ready to Move',
    image: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    tag: 'Hot Deal',
  },
  {
    id: 2,
    title: 'Luxury 2 BHK with Sea View',
    location: 'Vashi, Navi Mumbai',
    price: '₹95 Lakh',
    priceLabel: 'onwards',
    type: 'Residential',
    beds: 2,
    baths: 2,
    area: '980 sq.ft.',
    status: 'New Launch',
    image: 'https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    tag: 'New Launch',
  },
  {
    id: 3,
    title: 'Commercial Office Space',
    location: 'Sanpada, Navi Mumbai',
    price: '₹75 Lakh',
    priceLabel: 'onwards',
    type: 'Commercial',
    beds: 0,
    baths: 1,
    area: '650 sq.ft.',
    status: 'Ready to Move',
    image: 'https://images.pexels.com/photos/4534504/pexels-photo-4534504.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    tag: 'Prime Location',
  },
  {
    id: 4,
    title: 'Spacious 4 BHK Villa',
    location: 'Belapur, Navi Mumbai',
    price: '₹2.80 Cr',
    priceLabel: 'onwards',
    type: 'Residential',
    beds: 4,
    baths: 3,
    area: '2,400 sq.ft.',
    status: 'Under Construction',
    image: 'https://images.pexels.com/photos/7167073/pexels-photo-7167073.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    tag: 'Premium',
  },
  {
    id: 5,
    title: 'Modern 1 BHK Apartment',
    location: 'Panvel, Navi Mumbai',
    price: '₹45 Lakh',
    priceLabel: 'onwards',
    type: 'Residential',
    beds: 1,
    baths: 1,
    area: '520 sq.ft.',
    status: 'Ready to Move',
    image: 'https://images.pexels.com/photos/8082227/pexels-photo-8082227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    tag: 'Best Value',
  },
  {
    id: 6,
    title: 'IT Park Office Complex',
    location: 'Turbhe, Navi Mumbai',
    price: '₹1.10 Cr',
    priceLabel: 'onwards',
    type: 'Commercial',
    beds: 0,
    baths: 2,
    area: '1,100 sq.ft.',
    status: 'Ready to Move',
    image: 'https://images.pexels.com/photos/33719782/pexels-photo-33719782.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    tag: 'Investment',
  },
];

const statusColors: Record<string, string> = {
  'Ready to Move': 'bg-green-100 text-green-700',
  'New Launch': 'bg-blue-100 text-blue-700',
  'Under Construction': 'bg-orange-100 text-orange-700',
};

const tagColors: Record<string, string> = {
  'Hot Deal': 'bg-red-500 text-white',
  'New Launch': 'bg-[#0D1B3E] text-white',
  'Prime Location': 'bg-[#C9A84C] text-[#0D1B3E]',
  'Premium': 'bg-purple-600 text-white',
  'Best Value': 'bg-green-600 text-white',
  'Investment': 'bg-teal-600 text-white',
};

export default function Properties() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="properties" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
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
              Featured Properties
            </span>
            <div className="section-divider" />
          </div>
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-[#0D1B3E] mb-5">
            Handpicked{' '}
            <span className="text-[#C9A84C] italic">Premium</span>{' '}
            Properties
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our curated selection of residential and commercial properties
            across prime locations in Navi Mumbai.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-12 flex-wrap"
        >
          {['All', 'Residential', 'Commercial'].map((tab) => (
            <button
              key={tab}
              className={`font-inter text-sm font-semibold px-6 py-2.5 rounded-full border transition-all duration-300 ${
                tab === 'All'
                  ? 'bg-[#0D1B3E] text-white border-[#0D1B3E]'
                  : 'text-gray-600 border-gray-200 hover:border-[#C9A84C] hover:text-[#C9A84C]'
              }`}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Properties Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {properties.map((prop, i) => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="property-card bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 card-hover group"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="property-card-img w-full h-full object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Tag */}
                <div className={`absolute top-3 left-3 font-inter text-xs font-bold px-3 py-1 rounded-full ${tagColors[prop.tag]}`}>
                  {prop.tag}
                </div>

                {/* Type */}
                <div className="absolute top-3 right-3 bg-white/90 text-[#0D1B3E] font-inter text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <Tag size={10} />
                  {prop.type}
                </div>

                {/* Status */}
                <div className="absolute bottom-3 left-3">
                  <span className={`font-inter text-xs font-semibold px-3 py-1 rounded-full ${statusColors[prop.status]}`}>
                    {prop.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Location */}
                <div className="flex items-center gap-1.5 text-gray-400 text-xs font-inter mb-2">
                  <MapPin size={12} className="text-[#C9A84C]" />
                  {prop.location}
                </div>

                {/* Title */}
                <h3 className="font-playfair font-bold text-[#0D1B3E] text-lg mb-3 group-hover:text-[#C9A84C] transition-colors line-clamp-1">
                  {prop.title}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="font-playfair font-bold text-[#C9A84C] text-2xl">{prop.price}</span>
                  <span className="font-inter text-gray-400 text-xs">{prop.priceLabel}</span>
                </div>

                {/* Details */}
                <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                  {prop.beds > 0 && (
                    <div className="flex items-center gap-1.5 text-gray-500 text-xs font-inter">
                      <Bed size={14} className="text-[#C9A84C]" />
                      {prop.beds} Beds
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-gray-500 text-xs font-inter">
                    <Bath size={14} className="text-[#C9A84C]" />
                    {prop.baths} Baths
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 text-xs font-inter">
                    <Square size={14} className="text-[#C9A84C]" />
                    {prop.area}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-3 mt-4">
                  <a
                    href="tel:+919004099356"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#0D1B3E] text-white font-inter text-xs font-semibold py-2.5 rounded-lg hover:bg-[#162454] transition-colors"
                  >
                    <Phone size={13} />
                    Enquire Now
                  </a>
                  <button className="flex items-center justify-center gap-1.5 border border-[#C9A84C] text-[#C9A84C] font-inter text-xs font-semibold py-2.5 px-4 rounded-lg hover:bg-[#C9A84C] hover:text-[#0D1B3E] transition-colors">
                    Details <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="tel:+919004099356" className="btn-primary inline-flex items-center gap-2">
            View All Properties <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
