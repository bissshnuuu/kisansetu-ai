import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Search, MessageCircle } from 'lucide-react'
import Input from '../ui/Input'
import { Link } from 'react-router-dom'

const faqs = [
  {
    q: 'What is KisanSetu AI?',
    a: 'KisanSetu AI is an AI-powered agricultural assistant that helps farmers with crop disease detection, fertilizer recommendations, pest management, government scheme information, and farming best practices - all through an easy-to-use chat interface in Hindi, English, or Hinglish.',
  },
  {
    q: 'Is KisanSetu AI free to use?',
    a: 'Yes, KisanSetu AI is completely free for all farmers. Our mission is to make quality agricultural advice accessible to every farmer in India, regardless of their location or economic status.',
  },
  {
    q: 'How accurate is the disease detection?',
    a: 'Our AI model has been trained on thousands of crop images and achieves over 95% accuracy in disease identification. For critical decisions, we recommend cross-verifying with local agricultural experts.',
  },
  {
    q: 'Which crops are supported?',
    a: 'We support major crops including rice (dhan), wheat (gehu), maize (makka), sugarcane (ganna), vegetables (tomato, brinjal, bhindi), and fruits (mango, banana, citrus, guava). We are continuously adding more crops based on farmer requests.',
  },
  {
    q: 'Can I use KisanSetu in Hindi?',
    a: 'Yes! Kisan AI can understand and respond in Hindi, English, and Hinglish. Just ask your question in whichever language you are comfortable with.',
  },
  {
    q: 'Do I need internet access?',
    a: 'Yes, an internet connection is required as the AI processing happens on our servers. We recommend using Jio, Airtel, or BSNL 4G networks which work well in most rural areas.',
  },
  {
    q: 'How do I use the Disease Analyzer?',
    a: 'Simply take a clear photo of the affected crop part (leaf, stem, or fruit) and upload it. Kisan AI will analyze the image and provide disease identification, organic and chemical treatment options, and prevention tips within seconds.',
  },
  {
    q: 'What government schemes are covered?',
    a: 'We cover major central schemes like PM-KISAN (₹6,000/year), PMFBY (crop insurance), PMKSY (irrigation), KCC (credit card), NMSA (sustainable farming), PKVY (organic farming), SMAM (farm mechanization), and state-specific schemes.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = useMemo(
    () => faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())),
    [search]
  )

  return (
    <section className="py-20 lg:py-28 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Frequently Asked{' '}
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know about KisanSetu AI.
          </p>
        </motion.div>

        <div className="mb-8">
          <Input
            icon={Search}
            placeholder="Search questions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Search className="w-10 h-10 text-gray-700 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No matching questions found.</p>
                <p className="text-xs text-gray-600 mt-1">Try different keywords or ask Kisan AI directly.</p>
                <Link to="/kisan-ai" className="inline-flex items-center gap-2 mt-4 text-sm text-primary-400 hover:text-primary-300 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  Ask Kisan AI
                </Link>
              </motion.div>
            ) : (
              filtered.map((faq, i) => (
                <motion.div
                  key={faq.q}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="glass rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === faq.q ? null : faq.q)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-white hover:bg-white/5 transition-colors"
                  >
                    <span className="pr-4">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${openIndex === faq.q ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openIndex === faq.q && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
