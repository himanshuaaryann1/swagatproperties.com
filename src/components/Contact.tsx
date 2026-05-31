import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Phone,
  MapPin,
  Send,
  CheckCircle,
  MessageCircle,
  Clock,
  Mail,
} from 'lucide-react';

const propertyOptions = [
  'Residential Property – Buy',
  'Commercial Property – Buy',
  'New Project Booking',
  'Property Resale',
  'Investment Consultation',
  'Documentation Assistance',
  'Other',
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  requirement: string;
  message: string;
}

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    requirement: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF8F4] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-[#C9A84C]/8 rounded-full translate-x-1/2" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-[#0D1B3E]/5 rounded-full -translate-x-1/2" />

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
              Contact Us
            </span>
            <div className="section-divider" />
          </div>
          <h2 className="font-playfair font-bold text-4xl lg:text-5xl text-[#0D1B3E] mb-5">
            Let's Find Your{' '}
            <span className="text-[#C9A84C] italic">Perfect Property</span>
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Reach out to us today and let our experts guide you towards the best property
            decision of your life. First consultation is always free!
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Office Info Card */}
            <div className="bg-[#0D1B3E] rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#C9A84C]/10 rounded-full translate-x-16 -translate-y-16" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 gold-gradient rounded-xl flex items-center justify-center">
                    <MapPin size={18} className="text-[#0D1B3E]" />
                  </div>
                  <h3 className="font-playfair font-bold text-xl">Visit Our Office</h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="font-playfair font-bold text-[#C9A84C] text-lg mb-1">
                      Swagat Properties
                    </div>
                    <div className="font-inter text-white/70 text-sm leading-relaxed">
                      06, Guru Samruddhi Heights,<br />
                      Opp. Akshar One Tower,<br />
                      Plot No. 02, Sector 14, Sanpada,<br />
                      Navi Mumbai – 400705
                    </div>
                  </div>

                  <div className="w-full h-px bg-white/10" />

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <Phone size={16} className="text-[#C9A84C]" />
                    </div>
                    <div>
                      <div className="font-inter text-white/50 text-xs mb-0.5">Phone / WhatsApp</div>
                      <a href="tel:+919004099356" className="font-inter font-bold text-white hover:text-[#C9A84C] transition-colors">
                        +91 90040 99356
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-[#C9A84C]" />
                    </div>
                    <div>
                      <div className="font-inter text-white/50 text-xs mb-0.5">Business Hours</div>
                      <div className="font-inter text-white text-sm font-medium">Mon – Sat: 9:00 AM – 7:00 PM</div>
                      <div className="font-inter text-white/50 text-xs">Sunday: By Appointment</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-[#C9A84C]" />
                    </div>
                    <div>
                      <div className="font-inter text-white/50 text-xs mb-0.5">Email</div>
                      <div className="font-inter text-white text-sm font-medium">info@swagatproperties.com</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:+919004099356"
                className="btn-primary flex items-center justify-center gap-2 text-center py-4 text-sm"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href="https://wa.me/919004099356?text=Hello%20Swagat%20Properties%2C%20I%20am%20interested%20in%20a%20property%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn text-white font-inter font-bold py-4 px-4 rounded text-sm uppercase tracking-wide flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-60">
              <iframe
                title="Swagat Properties Location"
                src="https://maps.google.com/maps?q=Guru+Samruddhi+Heights,+Sector+14,+Sanpada,+Navi+Mumbai,+400705&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <a
              href="https://g.co/kgs/uwxD3X7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border-2 border-[#C9A84C] text-[#C9A84C] font-inter font-bold py-3 px-6 rounded-xl hover:bg-[#C9A84C] hover:text-[#0D1B3E] transition-all duration-300 text-sm"
            >
              <MapPin size={16} />
              Open in Google Maps
            </a>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="mb-7">
                <h3 className="font-playfair font-bold text-2xl text-[#0D1B3E] mb-2">
                  Send an Enquiry
                </h3>
                <p className="font-inter text-gray-500 text-sm">
                  Fill in your details and we'll get back to you within 30 minutes during business hours.
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={40} className="text-green-500" />
                  </div>
                  <h3 className="font-playfair font-bold text-2xl text-[#0D1B3E] mb-3">
                    Thank You!
                  </h3>
                  <p className="font-inter text-gray-500 mb-6 leading-relaxed">
                    Your enquiry has been received. Our team will contact you within 30 minutes.
                  </p>
                  <p className="font-inter text-sm text-gray-400">
                    For immediate assistance, call{' '}
                    <a href="tel:+919004099356" className="text-[#C9A84C] font-semibold">
                      +91 90040 99356
                    </a>
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-inter text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="font-inter text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-inter text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="font-inter text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                      Property Requirement *
                    </label>
                    <select
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      required
                      className="input-field bg-white"
                    >
                      <option value="">Select your requirement</option>
                      {propertyOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-inter text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                      Message / Additional Details
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your budget, preferred location, timeline, or any other details..."
                      className="input-field resize-none"
                    />
                  </div>

                  {/* Trust badges */}
                  <div className="flex items-center gap-4 text-xs font-inter text-gray-400 py-2">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle size={13} className="text-green-500" />
                      100% Confidential
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle size={13} className="text-green-500" />
                      No Spam
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle size={13} className="text-green-500" />
                      Free Consultation
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full btn-primary flex items-center justify-center gap-2.5 py-4 text-sm ${
                      loading ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#0D1B3E]/30 border-t-[#0D1B3E] rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Enquiry – Get Free Consultation
                      </>
                    )}
                  </button>

                  <p className="font-inter text-center text-xs text-gray-400">
                    Or call us directly:{' '}
                    <a href="tel:+919004099356" className="text-[#C9A84C] font-semibold hover:underline">
                      +91 90040 99356
                    </a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
