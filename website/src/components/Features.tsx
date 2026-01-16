import { motion } from 'framer-motion';
import {
  Users, Building2, TrendingUp, Activity,
  Mail, Share2, Brain, BarChart3,
  Calendar, Lock, Database, Code2
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Contact Management',
    description: 'Complete profiles, interaction history, smart segmentation, and lead tracking.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Building2,
    title: 'Company Tracking',
    description: 'Organization hierarchies, company-wide engagement, and industry classification.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: TrendingUp,
    title: 'Deal Pipeline',
    description: 'Visual Kanban boards, multi-pipeline support, and revenue forecasting.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Activity,
    title: 'Activity Management',
    description: 'Log calls, emails, meetings. Full timeline and follow-up reminders.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Campaign management, templates, personalization, and performance tracking.',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Share2,
    title: 'Social Media Hub',
    description: 'Multi-platform publishing, content calendar, and unified inbox.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: Brain,
    title: 'AI Marketing Suite',
    description: 'Content generation, social listening, A/B testing, and automation.',
    color: 'from-okyaku-red to-okyaku-red-light',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reports',
    description: 'Real-time dashboards, custom reports, and historical trends.',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    icon: Calendar,
    title: 'Calendar Sync',
    description: 'Google Calendar and Outlook integration for seamless scheduling.',
    color: 'from-teal-500 to-teal-600',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'JWT auth, role-based permissions, and complete audit trails.',
    color: 'from-slate-600 to-slate-700',
  },
  {
    icon: Database,
    title: 'Data Sovereignty',
    description: 'Self-hosted on your infrastructure. Your data never leaves.',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Code2,
    title: 'Source Code Access',
    description: 'Full source code included. Customize and extend as you need.',
    color: 'from-rose-500 to-rose-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-okyaku-red/10 text-okyaku-red font-medium text-sm mb-4">
            Everything Included
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-okyaku-dark mb-6">
            One Price. Every Feature.
          </h2>
          <p className="text-xl text-okyaku-gray max-w-3xl mx-auto">
            No tiers. No add-ons. No "contact sales for enterprise pricing."
            <br />
            Get the complete suite from day one.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group p-6 rounded-2xl bg-okyaku-light hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                <feature.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-okyaku-dark mb-2 group-hover:text-okyaku-red transition-colors">
                {feature.title}
              </h3>
              <p className="text-okyaku-gray">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
