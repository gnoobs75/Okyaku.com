import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-okyaku-light to-okyaku-light-alt">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-okyaku-red/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-okyaku-red-light/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-okyaku-red/5 to-okyaku-red-light/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-okyaku-red/10 text-okyaku-red font-medium text-sm mb-8"
          >
            <Zap size={16} />
            AI-Native CRM & Marketing Hub
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-okyaku-dark leading-tight mb-6"
          >
            Pay Once.
            <br />
            <span className="gradient-text">Own Forever.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-okyaku-gray max-w-3xl mx-auto mb-12"
          >
            The AI-Enabled CRM & Marketing Hub that doesn't charge you every month.
            <br />
            <span className="font-semibold text-okyaku-dark">Stop renting your business tools.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="https://github.com/gnoobs75/Okyaku"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              Get Started Free
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a href="#features" className="btn-secondary">
              See Features
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 p-6 rounded-2xl bg-white/60 backdrop-blur-sm shadow-lg shadow-black/5">
              <div className="p-3 rounded-xl bg-okyaku-red/10">
                <Zap className="text-okyaku-red" size={24} />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-okyaku-dark">$84K</div>
                <div className="text-sm text-okyaku-gray">5-Year Savings</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 p-6 rounded-2xl bg-white/60 backdrop-blur-sm shadow-lg shadow-black/5">
              <div className="p-3 rounded-xl bg-okyaku-red/10">
                <Users className="text-okyaku-red" size={24} />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-okyaku-dark">Unlimited</div>
                <div className="text-sm text-okyaku-gray">Users Included</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 p-6 rounded-2xl bg-white/60 backdrop-blur-sm shadow-lg shadow-black/5">
              <div className="p-3 rounded-xl bg-okyaku-red/10">
                <Shield className="text-okyaku-red" size={24} />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-okyaku-dark">100%</div>
                <div className="text-sm text-okyaku-gray">Data Ownership</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-okyaku-gray/30 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-okyaku-red"
          />
        </div>
      </motion.div>
    </section>
  );
}
