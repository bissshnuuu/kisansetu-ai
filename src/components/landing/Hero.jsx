import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MessageSquareText, ScanSearch, ArrowRight, Sparkles, Bot } from 'lucide-react'
import Button from '../ui/Button'

const statsData = [
  { value: '10K+', label: 'Farmers Assisted' },
  { value: '50+', label: 'Crops Covered' },
  { value: '95%', label: 'Accuracy Rate' },
  { value: '24/7', label: 'AI Support' },
]

function AnimatedStat({ value, label, delay }) {
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    const timer = setTimeout(() => {
      const numVal = parseInt(value.replace(/[^0-9]/g, ''))
      let current = 0
      const interval = setInterval(() => {
        current += Math.ceil(numVal / 30)
        if (current >= numVal) {
          current = numVal
          clearInterval(interval)
        }
        setDisplay(value.replace(/[0-9]/g, m => current >= parseInt(m) ? m : '0'))
      }, 40)
      return () => clearInterval(interval)
    }, delay * 1000)
    return () => clearTimeout(timer)
  }, [value, delay])

  return <span className="text-xl sm:text-2xl font-bold text-gradient-green">{value}</span>
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 via-transparent to-gray-950" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-500/8 rounded-full blur-[150px] animate-breathe" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-500/8 rounded-full blur-[120px] animate-float" />
      <div className="absolute top-1/3 left-1/4 w-2 h-2 rounded-full bg-primary-400 blur-[2px]" />
      <div className="absolute top-2/3 right-1/3 w-3 h-3 rounded-full bg-emerald-400 blur-[3px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4" />
            AI-Powered Agricultural Assistant
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight mb-6 text-balance"
          >
            <span className="text-white">Your</span>{' '}
            <span className="text-gradient">AI Agricultural</span>{' '}
            <span className="text-white">Officer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed text-balance"
          >
            Get instant crop advice, disease detection, and farming guidance powered by AI.
            Available 24/7, right in your pocket.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/kisan-ai">
              <Button size="lg" icon={Bot} className="text-base">
                Talk to Kisan AI
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/disease-analyzer">
              <Button variant="secondary" size="lg" icon={ScanSearch} className="text-base">
                Analyze Crop
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
          >
            {statsData.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="glass rounded-xl p-4 text-center hover:border-primary-500/20 transition-all duration-300"
              >
                <AnimatedStat value={stat.value} label={stat.label} delay={0.7 + i * 0.1} />
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
