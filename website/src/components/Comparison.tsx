import { motion } from 'framer-motion';
import { Check, X, ArrowRight } from 'lucide-react';

const comparisons = [
  {
    name: 'HubSpot',
    color: 'from-orange-400 to-orange-600',
    items: [
      { label: 'Pricing Model', competitor: '$45-3,600/mo', okyaku: 'One-time' },
      { label: 'AI Features', competitor: '$500+/mo add-on', okyaku: 'Included' },
      { label: 'Users', competitor: 'Per-seat pricing', okyaku: 'Unlimited' },
      { label: 'Data Location', competitor: 'HubSpot servers', okyaku: 'Your servers' },
      { label: 'API Limits', competitor: 'Tiered/metered', okyaku: 'Unlimited' },
      { label: 'Source Code', competitor: 'No', okyaku: 'Yes', competitorBad: true },
    ],
  },
  {
    name: 'Salesforce',
    color: 'from-blue-400 to-blue-600',
    items: [
      { label: 'Pricing Model', competitor: '$25-500/user/mo', okyaku: 'One-time' },
      { label: 'Einstein AI', competitor: '$50-75/user/mo extra', okyaku: 'Included' },
      { label: 'Implementation', competitor: 'Weeks to months', okyaku: 'Hours' },
      { label: 'Customization', competitor: 'Apex/consultants', okyaku: 'Standard code' },
      { label: 'Data Control', competitor: 'Salesforce cloud', okyaku: 'Your infrastructure' },
      { label: 'Total Ownership', competitor: 'Never', okyaku: 'Always', competitorBad: true },
    ],
  },
  {
    name: 'Pipedrive Stack',
    color: 'from-green-400 to-green-600',
    items: [
      { label: 'CRM', competitor: '$14-99/user/mo', okyaku: 'Included' },
      { label: 'Email (Mailchimp)', competitor: '$13-350/mo', okyaku: 'Included' },
      { label: 'Social (Buffer)', competitor: '$6-120/mo', okyaku: 'Included' },
      { label: 'AI Tools', competitor: '$20-100/mo', okyaku: 'Included' },
      { label: 'Total (5 users)', competitor: '$200-800/mo', okyaku: 'One-time' },
      { label: 'Integrations', competitor: 'Constant syncing', okyaku: 'Built-in' },
    ],
  },
];

export default function Comparison() {
  return (
    <section id="comparison" className="section-padding bg-okyaku-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-okyaku-dark mb-6">
            See How We <span className="gradient-text">Stack Up</span>
          </h2>
          <p className="text-xl text-okyaku-gray max-w-3xl mx-auto">
            Side-by-side comparison with the tools you're probably paying too much for right now.
          </p>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {comparisons.map((comparison, compIndex) => (
            <motion.div
              key={comparison.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: compIndex * 0.1 }}
              className="bg-white rounded-2xl shadow-xl shadow-black/5 overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${comparison.color} p-6`}>
                <div className="flex items-center justify-between">
                  <span className="text-white/80 font-medium">vs.</span>
                  <h3 className="text-2xl font-bold text-white">{comparison.name}</h3>
                </div>
              </div>

              {/* Comparison Items */}
              <div className="p-6">
                <div className="space-y-4">
                  {comparison.items.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex-1">
                        <div className="text-sm text-okyaku-gray mb-1">{item.label}</div>
                        <div className="flex items-center gap-2">
                          {item.competitorBad ? (
                            <X size={16} className="text-red-500 flex-shrink-0" />
                          ) : null}
                          <span className="text-okyaku-dark">{item.competitor}</span>
                        </div>
                      </div>
                      <ArrowRight size={16} className="text-okyaku-gray mt-6 flex-shrink-0" />
                      <div className="flex-1 text-right">
                        <div className="text-sm text-okyaku-gray mb-1">Okyaku</div>
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-okyaku-red font-semibold">{item.okyaku}</span>
                          <Check size={16} className="text-green-500 flex-shrink-0" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
