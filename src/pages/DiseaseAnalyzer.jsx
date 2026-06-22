import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScanSearch, AlertTriangle, AlertCircle, Info, Shield, Leaf, Image as ImageIcon, X, CheckCircle2, ArrowRight, Camera, RefreshCw, FlaskConical, Upload } from 'lucide-react'
import { analyzeCropDisease } from '../lib/gemini'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import { ResultsSkeleton } from '../components/ui/Skeleton'

const urgencyConfig = {
  low: { color: 'bg-green-500/10 text-green-400 border-green-500/20', label: 'Low', icon: CheckCircle2 },
  medium: { color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20', label: 'Medium', icon: AlertTriangle },
  high: { color: 'bg-red-500/10 text-red-400 border-red-500/20', label: 'High', icon: AlertCircle },
}

export default function DiseaseAnalyzer() {
  const [preview, setPreview] = useState(null)
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [activeTab, setActiveTab] = useState('chemical')
  const inputRef = useRef(null)

  const handleFile = useCallback((f) => {
    setError(null)
    setResult(null)
    if (!f || !f.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, WEBP).')
      return
    }
    if (f.size > 10 * 1024 * 1024) {
      setError('Image must be smaller than 10MB.')
      return
    }
    setFile(f)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(f)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    handleFile(e.dataTransfer.files[0])
  }, [handleFile])

  const analyze = useCallback(async () => {
    if (!preview) return
    setLoading(true)
    setError(null)
    try {
      const res = await analyzeCropDisease(preview)
      setResult(res)
    } catch {
      setError('Analysis failed. Please try again.')
    }
    setLoading(false)
  }, [preview])

  const reset = useCallback(() => {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError(null)
    setActiveTab('chemical')
  }, [])

  const UrgencyBadge = ({ urgency }) => {
    const config = urgencyConfig[urgency] || urgencyConfig.medium
    const Icon = config.icon
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${config.color}`}>
        <Icon className="w-3 h-3" />
        {config.label} Urgency
      </span>
    )
  }

  const isHealthy = result && result.confidence < 30

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-blue-500 mb-4 shadow-lg shadow-accent-500/20">
            <ScanSearch className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Crop Disease <span className="text-gradient">Analyzer</span></h1>
          <p className="text-gray-400 max-w-xl mx-auto">Upload a photo of your crop. Kisan AI will detect diseases, suggest organic & chemical treatments, and give prevention tips.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            {!preview ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 lg:p-12 text-center cursor-pointer transition-all duration-300 h-full flex flex-col items-center justify-center min-h-[320px] ${dragOver ? 'border-primary-500 bg-primary-500/5 scale-[1.02]' : 'border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]'}`}
              >
                <input ref={inputRef} type="file" accept="image/*" capture="environment" onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])} className="hidden" />
                <div className={`w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary-500/20 to-emerald-500/20 border ${dragOver ? 'border-primary-500/30' : 'border-primary-500/10'} flex items-center justify-center transition-all duration-300`}>
                  <Camera className={`w-10 h-10 ${dragOver ? 'text-primary-400' : 'text-gray-500'} transition-colors`} />
                </div>
                <p className="text-sm text-gray-300 font-medium mb-1">Upload crop image</p>
                <p className="text-xs text-gray-500">Take a photo with your phone or click to browse</p>
                <div className="flex flex-wrap justify-center gap-2 mt-6">
                  <span className="px-2.5 py-1 rounded-lg text-[10px] bg-white/5 text-gray-500">JPG</span>
                  <span className="px-2.5 py-1 rounded-lg text-[10px] bg-white/5 text-gray-500">PNG</span>
                  <span className="px-2.5 py-1 rounded-lg text-[10px] bg-white/5 text-gray-500">WEBP</span>
                  <span className="px-2.5 py-1 rounded-lg text-[10px] bg-white/5 text-gray-500">Max 10MB</span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
                  <img src={preview} alt="Uploaded crop" className="w-full h-72 sm:h-96 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <button
                    onClick={reset}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-3">
                  <Button onClick={reset} variant="secondary" className="flex-1" icon={RefreshCw} size="sm">
                    New Image
                  </Button>
                  {!result && (
                    <Button onClick={analyze} loading={loading} className="flex-[2]" size="sm" icon={loading ? undefined : ScanSearch}>
                      {loading ? 'Analyzing...' : 'Analyze Crop'}
                    </Button>
                  )}
                </div>
              </div>
            )}

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-red-300 font-medium">Error</p>
                    <p className="text-xs text-red-400/80 mt-0.5">{error}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-3">
            {!result && !loading && !preview && (
              <div className="h-full min-h-[320px] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center">
                    <ScanSearch className="w-8 h-8 text-gray-600" />
                  </div>
                  <p className="text-gray-500 text-sm">Upload a crop image to see analysis results here.</p>
                  <p className="text-gray-600 text-xs mt-2">Kisan AI will identify diseases and suggest treatments.</p>
                </div>
              </div>
            )}

            {loading && <ResultsSkeleton />}

            {result && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <GlassCard className={`p-5 lg:p-6 ${isHealthy ? 'border-green-500/20' : 'glow'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Disease Identified</p>
                      <h3 className="text-lg lg:text-xl font-bold text-white break-words">{result.disease}</h3>
                      {isHealthy && (
                        <p className="text-sm text-green-400 mt-1">✅ Your crop appears healthy! Continue your good farming practices.</p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <UrgencyBadge urgency={result.urgency} />
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                        {result.confidence}% confidence
                      </span>
                    </div>
                  </div>

                  <div className="w-full bg-white/5 rounded-full h-1.5 mb-6 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence}%` }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className={`h-full rounded-full ${isHealthy ? 'bg-green-500' : 'bg-gradient-to-r from-primary-500 to-emerald-500'}`}
                    />
                  </div>

                  <div className="space-y-5">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-400" />
                        <span className="text-xs font-semibold text-white uppercase tracking-wider">Symptoms</span>
                      </div>
                      <ul className="space-y-1">
                        {result.symptoms?.map((s, i) => (
                          <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/50 mt-1.5 shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {result.cause && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="w-4 h-4 text-blue-400" />
                          <span className="text-xs font-semibold text-white uppercase tracking-wider">Cause</span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">{result.cause}</p>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <FlaskConical className="w-4 h-4 text-primary-400" />
                        <span className="text-xs font-semibold text-white uppercase tracking-wider">Treatment</span>
                      </div>
                      <div className="flex gap-1 mb-3">
                        <button
                          onClick={() => setActiveTab('chemical')}
                          className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            activeTab === 'chemical'
                              ? 'bg-primary-500/15 text-primary-400 border border-primary-500/25'
                              : 'text-gray-500 hover:text-gray-300 border border-transparent'
                          }`}
                        >
                          Chemical
                        </button>
                        <button
                          onClick={() => setActiveTab('organic')}
                          className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            activeTab === 'organic'
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                              : 'text-gray-500 hover:text-gray-300 border border-transparent'
                          }`}
                        >
                          Organic
                        </button>
                      </div>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTab}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.15 }}
                        >
                          <div className={`rounded-xl p-4 ${activeTab === 'organic' ? 'bg-emerald-500/5 border border-emerald-500/10' : 'bg-primary-500/5 border border-primary-500/10'}`}>
                            <p className="text-sm text-gray-300 leading-relaxed">
                              {activeTab === 'organic' ? (result.organicTreatment || result.treatment) : result.treatment}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {result.prevention && result.prevention.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span className="text-xs font-semibold text-white uppercase tracking-wider">Prevention</span>
                        </div>
                        <ul className="space-y-1">
                          {result.prevention.map((p, i) => (
                            <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/50 mt-1.5 shrink-0" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </GlassCard>

                <div className="flex gap-3">
                  <Button onClick={reset} variant="secondary" className="flex-1" icon={RefreshCw} size="sm">
                    Analyze Another
                  </Button>
                  <a href="/kisan-ai" className="flex-1">
                    <Button className="w-full" size="sm" icon={ArrowRight}>
                      Ask Kisan AI
                    </Button>
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
