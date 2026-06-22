import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Activity, MessageSquareText, ScanSearch, FileText, Leaf, TrendingUp, Calendar, ArrowRight, Sprout, Sun, CloudRain, Thermometer, Wheat } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import { DashboardSkeleton } from '../components/ui/Skeleton'
import { Link } from 'react-router-dom'

const stats = [
  { label: 'Total AI Analyses', value: 47, icon: ScanSearch, change: '+12 this week', color: 'from-accent-500 to-blue-500' },
  { label: 'AI Consultations', value: 128, icon: MessageSquareText, change: '+23 this week', color: 'from-primary-500 to-emerald-500' },
  { label: 'Available Schemes', value: 12, icon: FileText, change: '2 new added', color: 'from-emerald-500 to-teal-500' },
  { label: 'Knowledge Articles', value: 5, icon: Leaf, change: 'All categories', color: 'from-purple-500 to-pink-500' },
]

const recentActivities = [
  { action: 'Analyzed crop disease', detail: 'Rice Blast detected — 87% confidence', time: '2h ago', icon: ScanSearch, color: 'text-accent-400' },
  { action: 'AI Consultation', detail: 'Fertilizer recommendations for wheat', time: '5h ago', icon: MessageSquareText, color: 'text-primary-400' },
  { action: 'Scheme Found', detail: 'PM-KISAN — Income support of ₹6,000/yr', time: '1d ago', icon: FileText, color: 'text-emerald-400' },
  { action: 'Guide Read', detail: 'Complete Rice Cultivation Guide', time: '2d ago', icon: Leaf, color: 'text-purple-400' },
  { action: 'Crop Analysis', detail: 'Healthy crop — No disease detected', time: '3d ago', icon: ScanSearch, color: 'text-green-400' },
]

const cropCategories = [
  { name: 'Rice', count: 3, color: 'from-green-500 to-emerald-500' },
  { name: 'Wheat', count: 2, color: 'from-yellow-500 to-orange-500' },
  { name: 'Maize', count: 1, color: 'from-blue-500 to-cyan-500' },
  { name: 'Vegetables', count: 4, color: 'from-red-500 to-pink-500' },
  { name: 'Fruits', count: 3, color: 'from-purple-500 to-indigo-500' },
]

const weatherTips = [
  { icon: Sun, text: 'Clear skies expected. Good for pesticide spraying.', color: 'text-yellow-400' },
  { icon: CloudRain, text: '70% chance of rain tomorrow. Delay irrigation.', color: 'text-blue-400' },
  { icon: Thermometer, text: 'Temperature rising. Ensure adequate crop hydration.', color: 'text-orange-400' },
]

function StatCard({ stat, index }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let current = 0
    const increment = Math.ceil(stat.value / 30)
    const timer = setInterval(() => {
      current += increment
      if (current >= stat.value) {
        setDisplayValue(stat.value)
        clearInterval(timer)
      } else {
        setDisplayValue(current)
      }
    }, 30)
    return () => clearInterval(timer)
  }, [stat.value])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <GlassCard className="p-5 lg:p-6">
        <div className="flex items-start justify-between mb-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
            <stat.icon className="w-5 h-5 text-white" />
          </div>
          <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-1 rounded-md">{stat.change}</span>
        </div>
        <div className="text-2xl lg:text-3xl font-bold text-white">{displayValue}</div>
        <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
      </GlassCard>
    </motion.div>
  )
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DashboardSkeleton />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center shadow-lg">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
            </div>
            <p className="text-gray-400 text-sm">Your farming analytics at a glance</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-2 rounded-lg">
            <Calendar className="w-3.5 h-3.5" />
            Last 7 days
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => <StatCard key={i} stat={s} index={i} />)}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <GlassCard className="p-5 lg:p-6" hover={false}>
              <div className="flex items-center gap-2 mb-5">
                <Activity className="w-4 h-4 text-primary-400" />
                <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
              </div>
              <div className="divide-y divide-white/5">
                {recentActivities.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                    className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className={`w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center shrink-0 ${a.color}`}>
                      <a.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium">{a.action}</p>
                      <p className="text-xs text-gray-500 mt-0.5 truncate">{a.detail}</p>
                    </div>
                    <span className="text-[10px] text-gray-600 shrink-0">{a.time}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-5 lg:p-6" hover={false}>
              <div className="flex items-center gap-2 mb-4">
                <CloudRain className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Weather-Based Tips</h3>
              </div>
              <div className="space-y-3">
                {weatherTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <tip.icon className={`w-5 h-5 ${tip.color} shrink-0 mt-0.5`} />
                    <p className="text-sm text-gray-400">{tip.text}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="space-y-6">
            <GlassCard className="p-5 lg:p-6" hover={false}>
              <div className="flex items-center gap-2 mb-4">
                <Wheat className="w-4 h-4 text-primary-400" />
                <h3 className="text-sm font-semibold text-white">Crop Categories</h3>
              </div>
              <div className="space-y-3">
                {cropCategories.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                      <Sprout className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white font-medium">{c.name}</p>
                      <p className="text-xs text-gray-500">{c.count} guides</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-primary-400 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            <Link to="/kisan-ai">
              <GlassCard className="p-5 lg:p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center">
                    <MessageSquareText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">Talk to Kisan AI</p>
                    <p className="text-xs text-gray-500 mt-0.5">Ask about your crops</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-primary-400" />
              </GlassCard>
            </Link>

            <Link to="/knowledge">
              <GlassCard className="p-5 lg:p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">Knowledge Center</p>
                    <p className="text-xs text-gray-500 mt-0.5">Access farming guides</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-primary-400" />
              </GlassCard>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
