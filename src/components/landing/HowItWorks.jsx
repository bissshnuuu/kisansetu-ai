import { motion } from 'framer-motion'
import { Upload, Brain, Leaf, ArrowDown } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Upload Crop Image',
    description: 'Take a photo of your crop with your phone and upload it to our platform. Any camera works.',
    color: 'from-accent-500 to-blue-500',
    detail: 'Works on all devices',
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    description: 'Kisan AI analyzes the image using advanced models trained on thousands of crop images for accurate results.',
    color: 'from-primary-500 to-emerald-500',
    detail: 'Results in seconds',
  },
  {
    icon: Leaf,
    title: 'Receive Treatment Plan',
    description: 'Get instant results with disease identification, organic & chemical treatments, urgency level, and prevention tips.',
    color: 'from-emerald-500 to-teal-500',
    detail: 'Actionable advice',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            How It{' '}
            <span className="text-gradient">Works</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Three simple steps to get AI-powered agricultural assistance.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] h-px bg-gradient-to-r from-primary-500/10 via-primary-500/30 to-emerald-500/10" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className="text-center relative group"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-sm font-semibold text-gray-400 mb-6 group-hover:border-primary-500/30 transition-colors">
                  0{i + 1}
                </div>
                <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300`}>
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed max-w-xs mx-auto mb-3">{step.description}</p>
                <span className="inline-block text-[10px] uppercase tracking-widest text-gray-600 font-medium">{step.detail}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
