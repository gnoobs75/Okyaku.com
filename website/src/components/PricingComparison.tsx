import { motion } from 'framer-motion';
import { Check, X, TrendingDown, AlertTriangle } from 'lucide-react';

const subscriptionTrap = [
  { name: 'HubSpot', year1: '$5,400', year3: '$16,200', year5: '$27,000' },
  { name: 'Salesforce', year1: '$9,000', year3: '$27,000', year5: '$45,000' },
  { name: 'Pipedrive + Tools', year1: '$3,600', year3: '$10,800', year5: '$18,000' },
];

const featureComparison = [
  { feature: 'CRM (Contacts, Companies, Deals)', competitors: 'Base tier', okyaku: true },
  { feature: 'Email Marketing', competitors: 'Add-on ($)', okyaku: true },
  { feature: 'Social Media Management', competitors: 'Separate tool ($)', okyaku: true },
  { feature: 'AI Content Generation', competitors: 'Premium tier ($$$)', okyaku: true },
  { feature: 'Social Listening', competitors: 'Enterprise only ($$$)', okyaku: true },
  { feature: 'A/B Testing', competitors: 'Add-on ($)', okyaku: true },
  { feature: 'Marketing Automation', competitors: 'Premium tier ($$)', okyaku: true },
  { feature: 'Unlimited Users', competitors: 'Per-seat pricing', okyaku: true },
  { feature: 'Unlimited API Calls', competitors: 'Metered/capped', okyaku: true },
  { feature: 'Source Code Access', competitors: 'Never', okyaku: true },
];

export default function PricingComparison() {
  return (
    <section id="pricing" className="section-padding bg-okyaku-dark-deep">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-okyaku-red/20 text-okyaku-red-light font-medium text-sm mb-4">
            <AlertTriangle size={16} />
            The Subscription Trap
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What You're <span className="gradient-text">Really</span> Paying
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            That "affordable" $50/month per user becomes <span className="text-white font-semibold">$3,000 per person</span> over 5 years.
          </p>
        </motion.div>

        {/* Subscription Cost Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-20"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-6 text-gray-400 font-medium">Platform (5 Users)</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-medium">Year 1</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-medium">Year 3</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-medium">Year 5</th>
                </tr>
              </thead>
              <tbody>
                {subscriptionTrap.map((item) => (
                  <tr key={item.name} className="border-b border-gray-800">
                    <td className="py-4 px-6 text-white font-medium">{item.name}</td>
                    <td className="py-4 px-6 text-center text-red-400">{item.year1}</td>
                    <td className="py-4 px-6 text-center text-red-400">{item.year3}</td>
                    <td className="py-4 px-6 text-center text-red-400 font-bold">{item.year5}</td>
                  </tr>
                ))}
                <tr className="bg-gradient-to-r from-okyaku-red/20 to-okyaku-red-light/20">
                  <td className="py-4 px-6 text-white font-bold">Okyaku</td>
                  <td className="py-4 px-6 text-center text-green-400 font-bold">One-time</td>
                  <td className="py-4 px-6 text-center text-green-400 font-bold">Same price</td>
                  <td className="py-4 px-6 text-center text-green-400 font-bold">Still the same</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Savings Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative mb-20 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-okyaku-red to-okyaku-red-light overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <TrendingDown size={48} className="text-white" />
              <div>
                <div className="text-5xl md:text-6xl font-black text-white">$72K - $84K</div>
                <div className="text-xl text-white/80">Saved over 5 years</div>
              </div>
            </div>
            <a
              href="https://github.com/gnoobs75/Okyaku"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-okyaku-red font-bold rounded-xl hover:bg-white/90 transition-colors"
            >
              Stop Renting Now
            </a>
          </div>
        </motion.div>

        {/* Feature Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Feature by Feature
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-6 text-gray-400 font-medium">Feature</th>
                  <th className="text-center py-4 px-6 text-gray-400 font-medium">Competitors</th>
                  <th className="text-center py-4 px-6 text-white font-bold">Okyaku</th>
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((item) => (
                  <tr key={item.feature} className="border-b border-gray-800">
                    <td className="py-4 px-6 text-white">{item.feature}</td>
                    <td className="py-4 px-6 text-center">
                      <span className="inline-flex items-center gap-2 text-gray-400">
                        <X size={16} className="text-red-400" />
                        {item.competitors}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-500/20">
                        <Check size={18} className="text-green-400" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
