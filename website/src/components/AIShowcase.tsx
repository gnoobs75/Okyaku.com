import { motion } from 'framer-motion';
import {
  Sparkles, Eye, Hash, Target,
  FlaskConical, Workflow, Server, Lock,
  Cpu, Infinity, DollarSign
} from 'lucide-react';

const aiFeatures = [
  {
    icon: Sparkles,
    title: 'Content Generation',
    description: 'Generate social posts optimized for each platform. Professional, casual, witty—any tone you need.',
  },
  {
    icon: Eye,
    title: 'Social Listening',
    description: 'Monitor brand mentions, track keywords, analyze sentiment, and detect trends in real-time.',
  },
  {
    icon: Hash,
    title: 'Hashtag Research',
    description: 'Discover trending hashtags, analyze performance, and get AI-powered recommendations.',
  },
  {
    icon: Target,
    title: 'Competitor Intelligence',
    description: 'Monitor competitor activity, analyze strategies, and get positioning insights.',
  },
  {
    icon: FlaskConical,
    title: 'A/B Testing',
    description: 'Test content variations with statistical significance analysis and automatic winner detection.',
  },
  {
    icon: Workflow,
    title: 'Engagement Automation',
    description: 'Rule-based workflows, trigger-action sequences, and multi-step automation.',
  },
];

const aiAdvantages = [
  {
    icon: Server,
    title: 'Runs Locally',
    description: 'AI runs on your hardware via Ollama. Your data never leaves your servers.',
  },
  {
    icon: Infinity,
    title: 'Unlimited Usage',
    description: 'Generate 10 posts or 10,000. No per-use costs, no API limits, no throttling.',
  },
  {
    icon: DollarSign,
    title: 'Zero AI Tax',
    description: 'The same AI capabilities that cost $500+/month elsewhere are included free.',
  },
  {
    icon: Lock,
    title: 'Complete Privacy',
    description: 'No external data transmission. Your business intelligence stays yours.',
  },
];

export default function AIShowcase() {
  return (
    <section id="ai" className="section-padding bg-gradient-to-b from-white to-okyaku-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-okyaku-red/10 text-okyaku-red font-medium text-sm mb-4">
            <Cpu size={16} />
            Powered by Llama 3.1
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-okyaku-dark mb-6">
            AI Without the <span className="gradient-text">AI Tax</span>
          </h2>
          <p className="text-xl text-okyaku-gray max-w-3xl mx-auto">
            When competitors charge $50-200/user/month for AI, we include it.
            <br />
            When they meter every API call, ours is unlimited.
          </p>
        </motion.div>

        {/* AI Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {aiFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative group p-6 rounded-2xl bg-white shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-okyaku-red/5 to-okyaku-red-light/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-okyaku-red to-okyaku-red-light mb-4">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-okyaku-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-okyaku-gray">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Advantages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-okyaku-dark overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-okyaku-red/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-okyaku-red-light/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative z-10 p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              The Okyaku AI Difference
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiAdvantages.map((advantage, index) => (
                <motion.div
                  key={advantage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex p-4 rounded-2xl bg-white/10 mb-4">
                    <advantage.icon className="text-okyaku-red-light" size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    {advantage.title}
                  </h4>
                  <p className="text-gray-400">
                    {advantage.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
