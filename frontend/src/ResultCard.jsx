import { motion } from 'framer-motion'

function ResultCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      className="bg-white rounded-2xl border border-neutral-200 p-6 mb-4"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium uppercase tracking-wide text-neutral-400">
          {item.content_type.replace('_', ' ')}
        </span>
        <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 text-neutral-500">
          {item.source === 'web_search' ? 'Web Search' : 'Knowledge Base'}
        </span>
      </div>

      {/* MCQ / Fill in the Blank */}
      {(item.content_type === 'mcq' || item.content_type === 'fill_blank') && (
        <>
          <p className="text-lg font-medium text-neutral-900 mb-3">
            {item.question || item.sentence}
          </p>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {item.options.map((opt) => (
              <div
                key={opt}
                className={`px-3 py-2 rounded-lg text-sm border ${
                  opt === item.correct_answer
                    ? 'bg-green-50 border-green-300 text-green-800 font-medium'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-600'
                }`}
              >
                {opt}
              </div>
            ))}
          </div>
          <p className="text-sm text-neutral-500">{item.explanation}</p>
        </>
      )}

      {/* True / False */}
      {item.content_type === 'true_false' && (
        <>
          <p className="text-lg font-medium text-neutral-900 mb-3">{item.statement}</p>
          <div className="mb-3">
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
          <p className="text-sm text-neutral-500">{item.explanation}</p>
        </>
      )}

      {/* This or That */}
      {item.content_type === 'this_or_that' && (
        <>
          <p className="text-lg font-medium text-neutral-900 mb-3">{item.prompt}</p>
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

      {/* Guess the Number */}
      {item.content_type === 'guess_number' && (
        <>
          <p className="text-lg font-medium text-neutral-900 mb-3">{item.question}</p>
          <div className="mb-3">
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-neutral-100 text-neutral-700">
              Target: {item.target_number} (±{item.tolerance})
            </span>
          </div>
          <p className="text-sm text-neutral-500">{item.explanation}</p>
        </>
      )}
    </motion.div>
  )
}

export default ResultCard