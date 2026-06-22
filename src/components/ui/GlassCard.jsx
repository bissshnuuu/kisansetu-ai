import { motion } from 'framer-motion'

export default function GlassCard({
  children, className = '', hover = true, glow = false,
  onClick, shine = true, gradientBorder = false, as: Tag = motion.div, ...props
}) {
  const Component = hover ? motion.div : 'div'

  const hoverProps = hover ? {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    whileHover: { y: -5, transition: { duration: 0.25, ease: 'easeOut' } }
  } : {}

  return (
    <Component
      {...hoverProps}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
        glow ? 'glow-card glow-green' : ''
      } ${
        gradientBorder ? 'gradient-border gradient-border-hover' : ''
      } ${
        hover ? 'shine cursor-pointer' : ''
      } ${
        onClick ? 'cursor-pointer' : ''
      } ${
        className || 'glass-card'
      }`}
      {...props}
    >
      {children}
    </Component>
  )
}
