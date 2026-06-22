import { forwardRef } from 'react'

const Input = forwardRef(({ icon: Icon, className = '', label, error, textarea, ...props }, ref) => {
  const base = 'w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all duration-200'
  const errorStyles = error ? 'border-red-500/50 focus:border-red-500' : 'border-white/10'
  const iconPadding = Icon ? 'pl-11' : ''

  const Component = textarea ? 'textarea' : 'input'

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-400 mb-1.5">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <Component
          ref={ref}
          className={`${base} ${errorStyles} ${iconPadding} ${textarea ? 'resize-none min-h-[100px]' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  )
})

Input.displayName = 'Input'
export default Input
