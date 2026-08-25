import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { generateBatch } from './api'
import ResultCard from './ResultCard'

const SPORTS = ['Cricket', 'Football', 'Tennis', 'Badminton', 'Basketball']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const CONTENT_TYPES = [
  { key: 'mcq', label: 'Multiple Choice' },
  { key: 'true_false', label: 'True / False' },
  { key: 'this_or_that', label: 'This or That' },
  { key: 'fill_blank', label: 'Fill in the Blank' },
  { key: 'guess_number', label: 'Guess the Number' },
]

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
    <div className="min-h-screen bg-[#F5F4EF] px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-2xl mx-auto"
      >
        <h1 className="text-4xl font-bold text-neutral-900 tracking-tight mb-2">
          Sports Content Generator
        </h1>
        <p className="text-neutral-500 mb-10">
          Generate quizzes, polls, and challenges for your sports content.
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
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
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
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <label className="block text-sm font-medium text-neutral-700 mb-3">Content Types</label>
          <div className="flex flex-wrap gap-2">
            {CONTENT_TYPES.map((ct) => (
              <button
                key={ct.key}
                onClick={() => toggleType(ct.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedTypes.includes(ct.key)
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                {ct.label}
              </button>
            ))}
          </div>
        </div>

                <div className="mb-8 flex items-center justify-between bg-white rounded-xl border border-neutral-200 px-4 py-3">
          <div>
            <p className="text-sm font-medium text-neutral-900">Trending Now</p>
            <p className="text-xs text-neutral-500">Pull content from this week's actual sports news</p>
          </div>
          <button
            onClick={() => setTrending(!trending)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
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
          className="w-full py-3 rounded-xl bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>

        {error && (
          <p className="text-sm text-red-600 mt-4">{error}</p>
        )}

        <div className="mt-10">
          <AnimatePresence>
            {results && results.items.map((item, i) => (
              <ResultCard key={i} item={item} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard
