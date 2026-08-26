import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowLeft, Sparkles, ListChecks, CircleHelp, SplitSquareHorizontal,
  TextCursorInput, Hash, Zap, Loader2
} from 'lucide-react'
import { generateBatch } from './api'
import ResultCard from './ResultCard'

const SPORTS = ['Cricket', 'Football', 'Tennis', 'Badminton', 'Basketball']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const CONTENT_TYPES = [
  { key: 'mcq', label: 'Multiple Choice', icon: ListChecks },
  { key: 'true_false', label: 'True / False', icon: CircleHelp },
  { key: 'this_or_that', label: 'This or That', icon: SplitSquareHorizontal },
  { key: 'fill_blank', label: 'Fill in the Blank', icon: TextCursorInput },
  { key: 'guess_number', label: 'Guess the Number', icon: Hash },
]

function SkeletonCard({ delay }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="bg-white rounded-2xl border border-neutral-200 p-6 mb-4 animate-pulse"
    >
      <div className="flex justify-between mb-4">
        <div className="h-3 w-16 bg-neutral-100 rounded" />
        <div className="h-3 w-20 bg-neutral-100 rounded" />
      </div>
      <div className="h-4 w-3/4 bg-neutral-100 rounded mb-4" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-9 bg-neutral-50 rounded-lg" />
        <div className="h-9 bg-neutral-50 rounded-lg" />
        <div className="h-9 bg-neutral-50 rounded-lg" />
        <div className="h-9 bg-neutral-50 rounded-lg" />
      </div>
    </motion.div>
  )
}

function Dashboard() {
  const [sport, setSport] = useState('Cricket')
  const [difficulty, setDifficulty] = useState('Medium')
  const [selectedTypes, setSelectedTypes] = useState(['mcq'])
  const [trending, setTrending] = useState(false)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  const toggleType = (key) => {
    setSelectedTypes((prev) =>
      prev.includes(key) ? prev.filter((t) => t !== key) : [...prev, key]
    )
  }

  const handleGenerate = async () => {
    if (selectedTypes.length === 0) {
      setError('Select at least one content type.')
      return
    }
    setLoading(true)
    setError(null)
    setResults(null)
    try {
      const data = await generateBatch({ sport, difficulty, contentTypes: selectedTypes, trending })
      setResults(data)
    } catch (err) {
      setError('Something went wrong. Is the backend running?')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F4EF]">
      <nav className="px-6 py-6 max-w-3xl mx-auto w-full flex items-center gap-4 sticky top-0 bg-[#F5F4EF]/90 backdrop-blur-sm z-10">
        <Link to="/" className="text-neutral-400 hover:text-neutral-900 transition-colors duration-200">
          <ArrowLeft size={18} />
        </Link>
        <span className="text-sm font-semibold text-neutral-900 tracking-tight">
          Sports Content Agent
        </span>
      </nav>

      <div className="px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight mb-1 mt-4">
            Generate content
          </h1>
          <p className="text-neutral-500 mb-10">
            Pick a sport, difficulty, and format — get Instagram-ready content in seconds.
          </p>

          <div className="mb-8">
            <label className="block text-sm font-medium text-neutral-700 mb-3">Sport</label>
            <div className="flex flex-wrap gap-2">
              {SPORTS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSport(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    sport === s
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'bg-white text-neutral-600 hover:bg-neutral-100 hover:border-neutral-300 border border-neutral-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-neutral-700 mb-3">Difficulty</label>
            <div className="flex gap-2">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    difficulty === d
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'bg-white text-neutral-600 hover:bg-neutral-100 hover:border-neutral-300 border border-neutral-200'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-3">Content Types</label>
            <div className="flex flex-wrap gap-2">
              {CONTENT_TYPES.map((ct) => (
                <button
                  key={ct.key}
                  onClick={() => toggleType(ct.key)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedTypes.includes(ct.key)
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'bg-white text-neutral-600 hover:bg-neutral-100 hover:border-neutral-300 border border-neutral-200'
                  }`}
                >
                  <ct.icon size={14} />
                  {ct.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8 flex items-center justify-between bg-white rounded-xl border border-neutral-200 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-neutral-50 flex items-center justify-center">
                <Zap size={14} className="text-neutral-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-900">Trending Now</p>
                <p className="text-xs text-neutral-500">Pull content from this week's actual sports news</p>
              </div>
            </div>
            <button
              onClick={() => setTrending(!trending)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 shrink-0 ${
                trending ? 'bg-neutral-900' : 'bg-neutral-200'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                  trending ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Generating...
              </>
            ) : (
              'Generate'
            )}
          </button>

          {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

          <div className="mt-10 sm:grid sm:grid-cols-2 sm:gap-4">
            {loading && (
              <>
                <SkeletonCard delay={0} />
                <SkeletonCard delay={0.05} />
                <SkeletonCard delay={0.1} />
                <SkeletonCard delay={0.15} />
              </>
            )}

            {!loading && !results && (
              <div className="sm:col-span-2 flex flex-col items-center text-center py-16 text-neutral-400">
                <Sparkles size={28} className="mb-3" />
                <p className="text-sm">Your generated content will show up here.</p>
              </div>
            )}

            <AnimatePresence>
              {results && results.items.map((item, i) => (
                <ResultCard key={i} item={item} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard