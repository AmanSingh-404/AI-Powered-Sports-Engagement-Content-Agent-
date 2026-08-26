import { motion } from 'framer-motion'
import {
  ListChecks, CircleHelp, SplitSquareHorizontal, TextCursorInput, Hash,
  Globe, Database, Check
} from 'lucide-react'

const TYPE_META = {
  mcq: { icon: ListChecks, label: 'Multiple Choice' },
  true_false: { icon: CircleHelp, label: 'True / False' },
  this_or_that: { icon: SplitSquareHorizontal, label: 'This or That' },
  fill_blank: { icon: TextCursorInput, label: 'Fill in the Blank' },
  guess_number: { icon: Hash, label: 'Guess the Number' },
}

function formatForInstagram(item) {
  switch (item.content_type) {
    case 'mcq':
      return `${item.question}\n\nA) ${item.options[0]}\nB) ${item.options[1]}\nC) ${item.options[2]}\nD) ${item.options[3]}\n\n#${item.sport}Quiz`
    case 'true_false':
      return `${item.statement}\n\nTrue or False? 🤔\n\n#${item.sport}Trivia`
    case 'this_or_that':
      return `${item.prompt}\n\n${item.options[0]} 🆚 ${item.options[1]}\n\nDrop your pick below! 👇`
    case 'fill_blank':
      return `${item.sentence}\n\nA) ${item.options[0]}\nB) ${item.options[1]}\nC) ${item.options[2]}\nD) ${item.options[3]}\n\n#FillInTheBlank`
    case 'guess_number':
      return `${item.question}\n\nDrop your guess below! 🔢\n\n#${item.sport}Challenge`
    default:
      return ''
  }
}

function ResultCard({ item, index }) {
  const meta = TYPE_META[item.content_type]
  const SourceIcon = item.source === 'web_search' ? Globe : Database

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      className="bg-white rounded-2xl border border-neutral-200 p-6 mb-4 hover:shadow-md hover:border-neutral-300 transition-all duration-200"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5 text-neutral-400">
          <meta.icon size={13} />
          <span className="text-xs font-medium uppercase tracking-wide">
            {meta.label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-neutral-100 text-neutral-500">
            <SourceIcon size={11} />
            {item.source === 'web_search' ? 'Web' : 'Knowledge Base'}
          </span>
          <button
            onClick={() => navigator.clipboard.writeText(formatForInstagram(item))}
            className="text-xs px-3 py-1 rounded-full bg-neutral-900 text-white hover:bg-neutral-700 transition-colors duration-200"
          >
            Copy for IG
          </button>
        </div>
      </div>

      {(item.content_type === 'mcq' || item.content_type === 'fill_blank') && (
        <>
          <p className="text-base font-medium text-neutral-900 mb-4 leading-snug">
            {item.question || item.sentence}
          </p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {item.options.map((opt) => (
              <div
                key={opt}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm border ${
                  opt === item.correct_answer
                    ? 'bg-green-50 border-green-300 text-green-800 font-medium'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-600'
                }`}
              >
                {opt === item.correct_answer && <Check size={13} className="shrink-0" />}
                <span className="truncate">{opt}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-neutral-500 leading-relaxed">{item.explanation}</p>
        </>
      )}

      {item.content_type === 'true_false' && (
        <>
          <p className="text-base font-medium text-neutral-900 mb-4 leading-snug">{item.statement}</p>
          <div className="mb-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                item.correct_answer
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              {item.correct_answer ? 'True' : 'False'}
            </span>
          </div>
          <p className="text-sm text-neutral-500 leading-relaxed">{item.explanation}</p>
        </>
      )}

      {item.content_type === 'this_or_that' && (
        <>
          <p className="text-base font-medium text-neutral-900 mb-4 leading-snug">{item.prompt}</p>
          <div className="flex gap-3">
            {item.options.map((opt) => (
              <div
                key={opt}
                className="flex-1 px-4 py-3 rounded-lg bg-neutral-50 border border-neutral-200 text-center text-sm font-medium text-neutral-700"
              >
                {opt}
              </div>
            ))}
          </div>
          <p className="text-xs text-neutral-400 mt-3">Opinion-based — no correct answer</p>
        </>
      )}

      {item.content_type === 'guess_number' && (
        <>
          <p className="text-base font-medium text-neutral-900 mb-4 leading-snug">{item.question}</p>
          <div className="mb-4">
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-neutral-100 text-neutral-700">
              Target: {item.target_number} (±{item.tolerance})
            </span>
          </div>
          <p className="text-sm text-neutral-500 leading-relaxed">{item.explanation}</p>
        </>
      )}
    </motion.div>
  )
}

export default ResultCard