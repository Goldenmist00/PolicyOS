"use client"

interface MappingResult {
  providerField: string
  standardField: string
  confidence: number
  explanation: string
}

interface MappingResultsProps {
  results: MappingResult[]
  loading: boolean
}

export default function MappingResults({ results, loading }: MappingResultsProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 95) return "from-emerald-400 to-teal-500"
    if (confidence >= 80) return "from-amber-400 to-orange-500"
    return "from-rose-400 to-red-500"
  }

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 95) return "bg-emerald-100 text-emerald-700"
    if (confidence >= 80) return "bg-amber-100 text-amber-700"
    return "bg-rose-100 text-rose-700"
  }

  return (
    <div className="glass p-6 rounded-xl">
      <h2 className="text-xl font-semibold text-slate-900 mb-6">Mapping Results</h2>

      <div className="space-y-4">
        {results.map((result, i) => (
          <div key={i} className="border-l-4 border-blue-600 pl-4 py-4 hover:bg-slate-50 rounded-r-lg transition">
            <div className="flex items-center justify-between mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono font-bold text-slate-900 text-sm truncate">{result.providerField}</span>
                  <span className="text-slate-400">→</span>
                  <span className="font-mono font-bold text-blue-600 text-sm truncate">{result.standardField}</span>
                </div>
              </div>
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg ml-4 flex-shrink-0 ${getConfidenceBadge(result.confidence)}`}
              >
                <span className="font-bold">{result.confidence}%</span>
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-3">{result.explanation}</p>

            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded font-semibold text-sm hover:bg-emerald-200 transition">
                Accept
              </button>
              <button className="px-4 py-1.5 bg-slate-100 text-slate-700 rounded font-semibold text-sm hover:bg-slate-200 transition">
                Reject
              </button>
              <button className="px-4 py-1.5 bg-slate-100 text-slate-700 rounded font-semibold text-sm hover:bg-slate-200 transition">
                Review
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition">
        Apply All Mappings
      </button>
    </div>
  )
}
