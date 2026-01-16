import { motion } from 'framer-motion';
import { ArrowRight, Zap, Check } from 'lucide-react';

const benefits = [
  'Full CRM & Marketing Suite',
  'AI Included & Unlimited',
  'Self-Hosted on Your Servers',
  'Complete Source Code',
  'No Per-Seat Pricing',
  'One-Time Purchase',
];

export default function CTA() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-okyaku-dark via-okyaku-dark-deep to-okyaku-dark" />

      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-okyaku-red/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-okyaku-red-light/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-okyaku-red/20 text-okyaku-red-light font-medium text-sm mb-8"
        >
          <Zap size={16} />
          Ready to Stop Renting?
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white mb-6"
        >
          Own Your Customer
          <br />
          <span className="gradient-text">Relationships</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
        >
          One purchase. Every feature. No subscriptions. Ever.
        </motion.p>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12"
        >
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-3 justify-center text-left"
            >
              <div className="p-1 rounded-full bg-green-500/20">
                <Check size={14} className="text-green-400" />
              </div>
              <span className="text-white text-sm md:text-base">{benefit}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://github.com/gnoobs75/Okyaku"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-okyaku-red to-okyaku-red-light rounded-2xl hover:shadow-2xl hover:shadow-okyaku-red/30 hover:-translate-y-1 transition-all duration-300"
          >
            Get Started on GitHub
            <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={24} />
          </a>
        </motion.div>

        {/* Quick Start */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
        >
          <p className="text-gray-400 text-sm mb-3">Quick start:</p>
          <code className="block text-okyaku-red-light font-mono text-sm md:text-base">
            git clone https://github.com/gnoobs75/Okyaku.git && cd Okyaku && ./setup.sh
          </code>
        </motion.div>
      </div>
    </section>
  );
}
