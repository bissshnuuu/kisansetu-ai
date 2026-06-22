import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Sprout, Users, Target } from 'lucide-react'

const stats = [
  { value: 10000, suffix: '+', label: 'Farmers Empowered', icon: Users, desc: 'Across 15 states in India', prefix: '' },
  { value: 50000, suffix: '+', label: 'Crops Analyzed', icon: Target, desc: 'With 95%+ accuracy', prefix: '' },
  { value: 2, suffix: 'Cr+', label: 'Losses Prevented', icon: TrendingUp, desc: 'Through early disease detection', prefix: '₹' },
  { value: 200, suffix: '+', label: 'Farming Guides', icon: Sprout, desc: 'In our Knowledge Center', prefix: '' },
]

function CountUp({ end, suffix, prefix, duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let start = 0
          const increment = Math.ceil(end / (duration * 60))
          const timer = setInterval(() => {
            start += increment
            if (start >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(start)
            }
          }, 16)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <span ref={ref} className="text-3xl lg:text-4xl font-bold text-gradient-green">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}

export default function Impact() {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-accent-500/5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our{' '}
            <span className="text-gradient">Impact</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Making a real difference in the lives of Indian farmers through AI technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 lg:p-8 text-center hover:border-primary-500/20 transition-all duration-300 glow-card"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-primary-500/20 to-emerald-500/20 border border-primary-500/10 flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6 text-primary-400" />
              </div>
              <CountUp end={s.value} suffix={s.suffix} prefix={s.prefix} />
              <div className="text-sm font-medium text-white mb-1 mt-1">{s.label}</div>
              <div className="text-xs text-gray-500">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
