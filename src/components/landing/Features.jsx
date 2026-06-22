import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bot, ScanSearch, FileText, LayoutDashboard, BookOpen, Shield } from 'lucide-react'
import GlassCard from '../ui/GlassCard'

const features = [
  {
    icon: Bot,
    title: 'Kisan AI',
    description: 'Chat with an AI agricultural officer who speaks your language. Get crop advice, pest management, and fertilizer recommendations instantly.',
    gradient: 'from-primary-500 to-emerald-500',
    to: '/kisan-ai',
  },
  {
    icon: ScanSearch,
    title: 'Crop Disease Analyzer',
    description: 'Upload a photo of your crop and AI identifies diseases with confidence scores, organic and chemical treatments, and prevention tips.',
    gradient: 'from-accent-500 to-blue-500',
    to: '/disease-analyzer',
  },
  {
    icon: FileText,
    title: 'Government Schemes',
    description: 'Discover PM-KISAN, PMFBY, KCC and other schemes you qualify for. Get eligibility details, application process, and document checklists.',
    gradient: 'from-emerald-500 to-teal-500',
    to: '/schemes',
  },
  {
    icon: LayoutDashboard,
    title: 'Smart Dashboard',
    description: 'Track your analyses, AI consultations, and farm activities in a beautiful analytics dashboard with real-time insights.',
    gradient: 'from-purple-500 to-pink-500',
    to: '/dashboard',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Center',
    description: 'Access comprehensive farming guides for rice, wheat, maize, vegetables, and fruits with detailed cultivation practices.',
    gradient: 'from-orange-500 to-red-500',
    to: '/knowledge',
  },
  {
    icon: Shield,
    title: '24/7 Availability',
    description: 'Round-the-clock AI assistance in Hindi, English, and Hinglish. No waiting, no appointments. Your agricultural officer anytime.',
    gradient: 'from-cyan-500 to-blue-500',
    to: '/kisan-ai',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/3 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Everything a Farmer{' '}
            <span className="text-gradient">Needs</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Powerful AI tools designed specifically for Indian agriculture and farming needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Link to={f.to}>
                <GlassCard className="p-6 lg:p-8 h-full glow-card">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                    <f.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <span className="text-primary-400">→</span>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
