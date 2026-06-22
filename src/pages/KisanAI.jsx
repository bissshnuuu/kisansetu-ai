import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Sprout, Bug, Droplets, Thermometer, Leaf, Trash2, Lightbulb, Copy, Check, ArrowDown, Sparkles, MessageCircle } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { chatWithAI } from '../lib/gemini'

const suggestions = [
  { icon: Sprout, text: 'Rice ki kheti kaise karein?', label: 'धान की खेती', color: 'text-emerald-400' },
  { icon: Bug, text: 'Gehu mein keet ka ilaaj?', label: 'गेहूं कीट', color: 'text-red-400' },
  { icon: Droplets, text: 'Sinchai ka sahi tarika?', label: 'सिंचाई', color: 'text-blue-400' },
  { icon: Thermometer, text: 'Garmi mein kaunsi fasal?', label: 'गर्मी की फसल', color: 'text-orange-400' },
  { icon: Leaf, text: 'Jaivik khad ke fayde?', label: 'जैविक खाद', color: 'text-green-400' },
  { icon: Lightbulb, text: 'PM-KISAN yojana kya hai?', label: 'सरकारी योजना', color: 'text-yellow-400' },
]

function MessageActions({ content }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(content.replace(/\*\*/g, '').replace(/•/g, ''))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [content])

  return (
    <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button
        onClick={handleCopy}
        className="flex items-center gap-1 text-[10px] text-gray-600 hover:text-gray-400 transition-colors"
      >
        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center shrink-0 mt-1 shadow-lg shadow-primary-500/20">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="flex items-center gap-3 px-4 py-3.5 rounded-2xl glass border border-white/5">
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        <span className="text-[10px] text-gray-500">Kisan AI is thinking...</span>
      </div>
    </div>
  )
}

export default function KisanAI() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '🙏 **Namaste! Mai Kisan AI hoon!**\n\nMain aapka personal AI agricultural officer hoon. Main **Hindi, English aur Hinglish** mein baat kar sakta hoon.\n\n🌾 **Poochhiye kisi bhi fasal ke baare mein** — dhaan, gehu, makka, ganna, sabziyan, fal\n🐛 **Keet aur rog** — apni fasal ko bachane ke upay\n🧪 **Khad (fertilizer)** — sahi matra aur tarika\n💧 **Sinchai** — paani prabandhan ke tips\n📋 **Sarkari yojanaen** — PM-KISAN, PMFBY, KCC ki jankari\n\n**Aap kaunsi fasal ki kheti karte hain aur kaunsi samasya hai? Batao!** 🌱'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [streaming, setStreaming] = useState('')
  const [showScrollBtn, setShowScrollBtn] = useState(false)
  const bottomRef = useRef(null)
  const containerRef = useRef(null)
  const textareaRef = useRef(null)

  const scrollToBottom = useCallback((force) => {
    if (force || showScrollBtn) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [showScrollBtn])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const handleScroll = () => {
      const dist = container.scrollHeight - container.scrollTop - container.clientHeight
      setShowScrollBtn(dist > 200)
    }
    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    scrollToBottom(true)
  }, [messages, streaming, scrollToBottom])

  const sendMessage = useCallback(async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input.trim() }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setLoading(true)
    setStreaming('')

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    try {
      const response = await chatWithAI(newMessages.map(m => ({ role: m.role, content: m.content })))
      let displayed = ''
      const words = response.split(' ')
      const chunkSize = 3
      for (let i = 0; i < words.length; i += chunkSize) {
        displayed += (i > 0 ? ' ' : '') + words.slice(i, i + chunkSize).join(' ')
        setStreaming(displayed)
        await new Promise(r => setTimeout(r, 8))
      }
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setStreaming('')
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: '**Kisan AI**: Sorry, I encountered an error. Please try again. 🙏' }])
    }
    setLoading(false)
  }, [input, loading, messages])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleInputChange = (e) => {
    setInput(e.target.value)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 128) + 'px'
    }
  }

  const clearChat = () => {
    setMessages([
      { role: 'assistant', content: '🙏 **Namaste! Mai Kisan AI hoon!**\n\nMain aapka personal AI agricultural officer hoon. Main **Hindi, English aur Hinglish** mein baat kar sakta hoon.\n\n🌾 **Aap kaunsi fasal ki kheti karte hain? Batao!**' }
    ])
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col pt-16">
      <div className="flex-1 max-w-4xl mx-auto w-full px-4 flex flex-col">
        <div className="flex items-center justify-between py-4 border-b border-white/5 mb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-white">Kisan AI</h1>
              <p className="text-xs text-gray-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Speaks Hindi & English
              </p>
            </div>
          </div>
          <button
            onClick={clearChat}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            New Chat
          </button>
        </div>

        <div ref={containerRef} className="flex-1 overflow-y-auto space-y-4 pb-4 scroll-smooth relative">
          {messages.length === 1 && !loading && !streaming && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-primary-400" />
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Suggested Questions</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInput(s.text)
                      setTimeout(() => textareaRef.current?.focus(), 100)
                    }}
                    className="group inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary-500/20 text-xs text-gray-300 hover:text-white transition-all duration-200"
                  >
                    <s.icon className={`w-3.5 h-3.5 ${s.color}`} />
                    <span className="hidden sm:inline">{s.label}</span>
                    <span className="sm:hidden">{s.text}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <AnimatePresence mode="popLayout">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.25 }}
                className={`flex gap-3 group ${msg.role === 'user' ? 'justify-end' : ''}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center shrink-0 mt-1 shadow-lg shadow-primary-500/20">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={`max-w-[88%] sm:max-w-[75%] ${msg.role === 'user' ? 'order-1' : ''}`}>
                  <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary-500/15 border border-primary-500/25 text-gray-100 message-bubble-user'
                      : 'glass border border-white/5 text-gray-200 message-bubble-assistant'
                  }`}>
                    <ReactMarkdown
                      components={{
                        strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
                        ul: ({ children }) => <ul className="space-y-0.5 my-1">{children}</ul>,
                        li: ({ children }) => <li className="flex items-start gap-1.5 text-gray-300"><span className="text-primary-400 mt-1 shrink-0">•</span><span>{children}</span></li>,
                        p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
                        code: ({ children }) => <code className="px-1.5 py-0.5 rounded bg-white/5 text-primary-300 text-xs">{children}</code>,
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                  {msg.role === 'assistant' && <MessageActions content={msg.content} />}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4 text-gray-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {streaming && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center shrink-0 mt-1 shadow-lg shadow-primary-500/20">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="max-w-[88%] sm:max-w-[75%]">
                <div className="rounded-2xl px-4 py-3 text-sm leading-relaxed glass border border-white/5 text-gray-200">
                  <ReactMarkdown>{streaming}</ReactMarkdown>
                  <span className="inline-block w-2 h-4 bg-primary-400 ml-0.5 animate-pulse rounded-sm" />
                </div>
              </div>
            </motion.div>
          )}

          {loading && !streaming && <TypingIndicator />}

          <div ref={bottomRef} />
        </div>

        <AnimatePresence>
          {showScrollBtn && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => scrollToBottom(true)}
              className="absolute bottom-24 right-8 w-10 h-10 rounded-full bg-primary-500/20 border border-primary-500/30 backdrop-blur-sm flex items-center justify-center text-primary-400 hover:bg-primary-500/30 transition-all shadow-lg"
            >
              <ArrowDown className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <div className="sticky bottom-0 pb-4 pt-3 bg-gradient-to-t from-gray-950 via-gray-950/95 to-transparent mt-auto shrink-0">
          <div className="flex items-end gap-2 glass-strong rounded-2xl p-1.5 transition-all duration-200 focus-within:border-primary-500/30">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Apni samasya hindi ya english mein batao..."
              rows={1}
              className="flex-1 bg-transparent border-none outline-none resize-none px-3 py-2.5 text-sm text-white placeholder-gray-500 max-h-32 no-scrollbar"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary-500 to-emerald-500 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:from-primary-400 hover:to-emerald-400 transition-all shrink-0 shadow-lg shadow-primary-500/20"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
          <p className="text-[10px] text-gray-600 text-center mt-2">
            Responses are AI-generated. Verify critical decisions with local experts. 🌾
          </p>
        </div>
      </div>
    </div>
  )
}
