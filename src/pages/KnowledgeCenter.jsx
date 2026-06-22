import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, BookOpen, Clock, BarChart3, ArrowRight, X, Sprout, Wheat, Leaf, Apple, Grape } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import guides from '../data/guides.json'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'

const categories = ['All', ...guides.map(g => g.category).filter((v, i, a) => a.indexOf(v) === i)]

const categoryIcons = {
  Rice: Sprout,
  Wheat: Wheat,
  Maize: Leaf,
  Vegetables: Apple,
  Fruits: Grape,
}

const difficultyColors = {
  Beginner: 'bg-green-500/10 text-green-400 border-green-500/20',
  Intermediate: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Advanced: 'bg-red-500/10 text-red-400 border-red-500/20',
}

function GuideDetail({ guide, onBack }) {
  const Icon = categoryIcons[guide.category] || Sprout

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors group"
        >
          <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
          Back to guides
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-start gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center shrink-0 shadow-lg">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">{guide.title}</h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{guide.readTime}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${difficultyColors[guide.difficulty]}`}>{guide.difficulty}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/5 text-gray-400">{guide.category}</span>
              </div>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <GlassCard className="p-6 lg:p-8" hover={false}>
              <ReactMarkdown
                components={{
                  h1: ({ children }) => <h1 className="text-2xl font-bold text-white mt-8 mb-4 first:mt-0">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-xl font-bold text-white mt-6 mb-3 flex items-center gap-2">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-lg font-semibold text-white mt-5 mb-2">{children}</h3>,
                  p: ({ children }) => <p className="text-sm text-gray-300 leading-relaxed mb-4">{children}</p>,
                  ul: ({ children }) => <ul className="space-y-1.5 mb-4">{children}</ul>,
                  li: ({ children }) => <li className="text-sm text-gray-300 flex items-start gap-2"><span className="text-primary-400 mt-1 shrink-0">•</span><span>{children}</span></li>,
                  table: ({ children }) => <div className="overflow-x-auto mb-4 rounded-xl border border-white/5"><table className="w-full text-sm border-collapse">{children}</table></div>,
                  th: ({ children }) => <th className="border-b border-white/5 px-4 py-2.5 text-left text-white font-medium bg-white/5">{children}</th>,
                  td: ({ children }) => <td className="border-b border-white/5 px-4 py-2.5 text-gray-300">{children}</td>,
                  strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
                  code: ({ children }) => <code className="px-1.5 py-0.5 rounded bg-white/5 text-primary-300 text-xs">{children}</code>,
                }}
              >
                {guide.content}
              </ReactMarkdown>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function KnowledgeCenter() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedGuide, setSelectedGuide] = useState(null)

  const filtered = useMemo(() => guides.filter(g => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase()) || g.excerpt.toLowerCase().includes(search.toLowerCase())
    const matchCategory = selectedCategory === 'All' || g.category === selectedCategory
    return matchSearch && matchCategory
  }), [search, selectedCategory])

  if (selectedGuide) {
    return <GuideDetail guide={selectedGuide} onBack={() => setSelectedGuide(null)} />
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 mb-4 shadow-lg">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Knowledge <span className="text-gradient">Center</span></h1>
          <p className="text-gray-400 max-w-xl mx-auto">Comprehensive farming guides and best practices for all major crops. Detailed cultivation techniques, pest management, and more.</p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1">
            <Input icon={Search} placeholder="Search guides by title or keywords..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                  selectedCategory === c
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                    : 'bg-white/5 text-gray-400 border border-white/5 hover:border-white/20'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <BookOpen className="w-12 h-12 text-gray-700 mx-auto mb-4" />
              <p className="text-gray-500">No guides found matching your search.</p>
              <button onClick={() => { setSearch(''); setSelectedCategory('All') }} className="text-sm text-primary-400 hover:text-primary-300 mt-2 transition-colors">
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((guide, i) => {
                const Icon = categoryIcons[guide.category] || Sprout
                return (
                  <motion.div
                    key={guide.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelectedGuide(guide)}
                  >
                    <GlassCard className="p-6 h-full flex flex-col glow-card">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-emerald-500/20 border border-primary-500/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary-400" />
                      </div>
                      <h3 className="text-base font-semibold text-white mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">{guide.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed mb-4 flex-1 line-clamp-3">{guide.excerpt}</p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 text-[10px] text-gray-500">
                            <Clock className="w-3 h-3" />
                            {guide.readTime}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${difficultyColors[guide.difficulty]}`}>
                            {guide.difficulty}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-primary-400 transition-colors" />
                      </div>
                    </GlassCard>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
