import { Link } from 'react-router-dom'
import { Sprout, Github, Twitter, Mail, Heart, ArrowUp } from 'lucide-react'

const footerLinks = {
  Platform: [
    { label: 'Kisan AI', to: '/kisan-ai' },
    { label: 'Disease Analyzer', to: '/disease-analyzer' },
    { label: 'Schemes', to: '/schemes' },
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Knowledge Center', to: '/knowledge' },
  ],
  Resources: [
    { label: 'Rice Guide', to: '/knowledge' },
    { label: 'Wheat Guide', to: '/knowledge' },
    { label: 'Vegetable Guide', to: '/knowledge' },
    { label: 'Fruit Guide', to: '/knowledge' },
  ],
  Company: [
    { label: 'About', to: '#' },
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
    { label: 'Contact Us', to: '#' },
  ],
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-white/5 bg-gray-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary-500/20 transition-shadow">
                <Sprout className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-bold text-white">Kisan<span className="text-primary-400">Setu</span></span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-4 max-w-xs">
              Your AI Agricultural Officer. Empowering Indian farmers with AI-driven insights for better crop management and higher yields.
            </p>
            <div className="flex items-center gap-2">
              {[
                { icon: Github, href: '#', label: 'GitHub' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Mail, href: '#', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white flex items-center justify-center text-gray-400 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map(l => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} KisanSetu AI. Made with dedication for Indian farmers.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-gray-600 flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-500" /> for Indian Farmers
            </p>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
