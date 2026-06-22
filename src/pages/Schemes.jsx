import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, FileText, ChevronDown, Building2, IndianRupee, Shield, Droplets, Sprout, Tractor, Leaf, Users, Bookmark, BookmarkCheck, ExternalLink } from 'lucide-react'
import schemes from '../data/schemes.json'
import Input from '../components/ui/Input'
import GlassCard from '../components/ui/GlassCard'

const categories = [...new Set(schemes.map(s => s.category))]
const categoryIcons = {
  'Income Support': IndianRupee,
  'Insurance': Shield,
  'Irrigation': Droplets,
  'Credit': Building2,
  'Sustainable Farming': Leaf,
  'Infrastructure': Tractor,
  'Crop Production': Sprout,
  'Organic Farming': Leaf,
  'Farm Machinery': Tractor,
}

export default function Schemes() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedType, setSelectedType] = useState('All')
  const [expandedId, setExpandedId] = useState(null)
  const [bookmarked, setBookmarked] = useState(new Set())

  const filtered = useMemo(() => schemes.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase())
    const matchCategory = selectedCategory === 'All' || s.category === selectedCategory
    const matchType = selectedType === 'All' || s.type === selectedType
    return matchSearch && matchCategory && matchType
  }), [search, selectedCategory, selectedType])

  const toggleBookmark = (id) => {
    setBookmarked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 mb-4 shadow-lg">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Government <span className="text-gradient">Schemes</span></h1>
          <p className="text-gray-400 max-w-xl mx-auto">Discover agricultural schemes, subsidies, and welfare programs you are eligible for. Bookmark schemes you are interested in.</p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <Input icon={Search} placeholder="Search schemes by name or description..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500/50 appearance-none cursor-pointer min-w-[140px]"
            >
              <option value="All">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500/50 appearance-none cursor-pointer min-w-[110px]"
            >
              <option value="All">All Types</option>
              <option value="Central">Central</option>
              <option value="State">State</option>
            </select>
          </div>
        </div>

        {bookmarked.size > 0 && (
          <div className="mb-4 flex items-center gap-2 text-xs text-gray-500">
            <BookmarkCheck className="w-3.5 h-3.5 text-primary-400" />
            {bookmarked.size} scheme{bookmarked.size > 1 ? 's' : ''} bookmarked
          </div>
        )}

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <Search className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                <p className="text-gray-500">No schemes found matching your criteria.</p>
                <button onClick={() => { setSearch(''); setSelectedCategory('All'); setSelectedType('All') }} className="text-sm text-primary-400 hover:text-primary-300 mt-2 transition-colors">
                  Clear filters
                </button>
              </motion.div>
            ) : filtered.map((scheme, i) => {
              const Icon = categoryIcons[scheme.category] || FileText
              const isExpanded = expandedId === scheme.id
              const isBookmarked = bookmarked.has(scheme.id)
              return (
                <motion.div
                  key={scheme.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <GlassCard
                    className={`p-5 lg:p-6 transition-all duration-200 ${isExpanded ? 'border-primary-500/20' : ''} ${isBookmarked ? 'border-primary-500/20' : ''}`}
                    hover={false}
                  >
                    <div className="flex items-start gap-4 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : scheme.id)}>
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-emerald-500/20 border border-primary-500/10 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-primary-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-base font-semibold text-white truncate">{scheme.name}</h3>
                            <p className="text-xs text-gray-500 mt-0.5">{scheme.category} &middot; {scheme.type} Government</p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleBookmark(scheme.id) }}
                              className={`p-1.5 rounded-lg transition-colors ${isBookmarked ? 'text-primary-400' : 'text-gray-600 hover:text-gray-400'}`}
                            >
                              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                            </button>
                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                          </div>
                        </div>
                        {!isExpanded && (
                          <p className="text-sm text-gray-400 mt-2 line-clamp-2">{scheme.description}</p>
                        )}
                      </div>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/5 mt-4 pt-4 space-y-4">
                            <div>
                              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 font-medium">Description</p>
                              <p className="text-sm text-gray-300 leading-relaxed">{scheme.description}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
                                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 font-medium">Eligibility</p>
                                <p className="text-sm text-gray-300 leading-relaxed">{scheme.eligibility}</p>
                              </div>
                              <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
                                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 font-medium">Benefits</p>
                                <p className="text-sm text-gray-300 leading-relaxed">{scheme.benefits}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 font-medium">Required Documents</p>
                              <div className="flex flex-wrap gap-1.5">
                                {scheme.documents.map((d, i) => (
                                  <span key={i} className="px-3 py-1.5 rounded-lg text-xs bg-white/5 border border-white/5 text-gray-300">
                                    {d}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1.5 font-medium">Application Process</p>
                              <p className="text-sm text-gray-300 leading-relaxed">{scheme.process}</p>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500 pt-2 border-t border-white/5">
                              <Building2 className="w-3.5 h-3.5" />
                              {scheme.ministry}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlassCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-600">
            Scheme information is regularly updated. Please verify with your local agriculture office for the latest details.
          </p>
        </div>
      </div>
    </div>
  )
}
