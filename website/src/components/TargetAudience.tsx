import { motion } from 'framer-motion';
import { TrendingUp, Shield, Code, PiggyBank } from 'lucide-react';

const audiences = [
  {
    icon: TrendingUp,
    title: 'Growing Businesses',
    points: [
      'Tired of per-seat pricing that punishes growth',
      'Need CRM + marketing without multiple subscriptions',
      'Want AI without the AI tax',
    ],
  },
  {
    icon: Shield,
    title: 'Privacy-Conscious Organizations',
    points: [
      'Customer data must stay in-house',
      'Compliance requirements (GDPR, HIPAA, etc.)',
      'No third-party data processing',
    ],
  },
  {
    icon: Code,
    title: 'Technical Teams',
    points: [
      'Want to customize and extend',
      'Need API access without limits',
      'Value source code ownership',
    ],
  },
  {
    icon: PiggyBank,
    title: 'Cost-Conscious Leaders',
    points: [
      'Done with subscription bloat',
      'Want predictable costs',
      'Prefer CapEx over OpEx',
    ],
  },
];

export default function TargetAudience() {
  return (
    <section className="section-padding bg-white">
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
            Who Is Okyaku For?
          </h2>
          <p className="text-xl text-okyaku-gray max-w-3xl mx-auto">
            Built for teams who believe in ownership over rental.
          </p>
        </motion.div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group p-8 rounded-2xl border-2 border-okyaku-light hover:border-okyaku-red/30 transition-colors duration-300"
            >
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-okyaku-red to-okyaku-red-light">
                  <audience.icon className="text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-okyaku-dark mb-4">
                    {audience.title}
                  </h3>
                  <ul className="space-y-3">
                    {audience.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-3 text-okyaku-gray">
                        <span className="w-1.5 h-1.5 rounded-full bg-okyaku-red mt-2 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
