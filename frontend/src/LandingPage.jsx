import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, Search, Database, ArrowRight } from 'lucide-react'

const FEATURES = [
  {
    icon: Sparkles,
    title: '5 content formats',
    description: 'MCQs, true/false, polls, fill-in-the-blank, and guess-the-number — ready for Instagram.',
  },
  {
    icon: Search,
    title: 'Web-grounded facts',
    description: 'Pulls fresh, current sports data through web search when it matters.',
  },
  {
    icon: Database,
    title: 'Verified knowledge base',
    description: 'Falls back on a curated set of stable, historical facts for accuracy.',
  },
]

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F5F4EF] flex flex-col">
      <nav className="px-6 py-6 max-w-4xl mx-auto w-full flex items-center justify-between">
        <span className="text-sm font-semibold text-neutral-900 tracking-tight">
          Sports Content Agent
        </span>
        <Link
          to="/generate"
          className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors duration-200"
        >
          Open Dashboard →
        </Link>
      </nav>

      <div className="flex-1 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl mx-auto px-6 py-16 text-center"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
            Sports content, generated.
          </h1>
          <p className="text-neutral-500 text-lg mb-10 max-w-xl mx-auto">
            An AI agent that turns sports facts into Instagram-ready quizzes and polls —
            grounded in real data, formatted for engagement.
          </p>

          <Link
            to="/generate"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors duration-200"
          >
            Start generating
            <ArrowRight size={16} />
          </Link>

          <div className="grid sm:grid-cols-3 gap-6 mt-20 text-left">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl border border-neutral-200 p-5">
                <f.icon size={18} className="text-neutral-400 mb-3" />
                <h3 className="text-sm font-semibold text-neutral-900 mb-1">{f.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <footer className="px-6 py-6 text-center">
        <p className="text-xs text-neutral-400">Built for the StapuBox AI Engineer Intern assignment</p>
      </footer>
    </div>
  )
}

export default LandingPage