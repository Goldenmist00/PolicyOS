"use client"

import { useState } from "react"

interface APIKey {
  id: number
  name: string
  key: string
  created: string
  lastUsed: string | string
  requests: number
}

interface APIKeysListProps {
  keys: APIKey[]
  onDelete: (id: number) => void
}

export default function APIKeysList({ keys, onDelete }: APIKeysListProps) {
  const [revealedKeys, setRevealedKeys] = useState<Set<number>>(new Set())
  const [copiedKey, setCopiedKey] = useState<number | null>(null)

  const toggleReveal = (id: number) => {
    const newRevealed = new Set(revealedKeys)
    if (newRevealed.has(id)) {
      newRevealed.delete(id)
    } else {
      newRevealed.add(id)
    }
    setRevealedKeys(newRevealed)
  }

  const copyToClipboard = (key: string, id: number) => {
    navigator.clipboard.writeText(key)
    setCopiedKey(id)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const maskKey = (key: string) => {
    return key.substring(0, 10) + "..." + key.substring(key.length - 6)
  }

  return (
    <div className="space-y-3">
      {keys.map((key) => (
        <div
          key={key.id}
          className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-white">{key.name}</h4>
              <p className="text-xs text-slate-400 mt-1">Created {key.created}</p>
            </div>
            <button
              onClick={() => onDelete(key.id)}
              className="text-red-400 hover:text-red-300 text-sm font-semibold transition"
            >
              Delete
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 bg-slate-900 px-3 py-2 rounded font-mono text-sm">
              <span className="text-slate-400 flex-1 truncate">
                {revealedKeys.has(key.id) ? key.key : maskKey(key.key)}
              </span>
              <button onClick={() => toggleReveal(key.id)} className="text-slate-400 hover:text-slate-200 transition">
                {revealedKeys.has(key.id) ? "👁️" : "🔒"}
              </button>
              <button
                onClick={() => copyToClipboard(key.key, key.id)}
                className="text-slate-400 hover:text-slate-200 transition"
              >
                {copiedKey === key.id ? "✓" : "📋"}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-xs">
              <div>
                <p className="text-slate-400 font-semibold mb-1">Last Used</p>
                <p className="text-slate-200">{key.lastUsed}</p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold mb-1">Requests</p>
                <p className="text-slate-200">{key.requests.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400 font-semibold mb-1">Status</p>
                <p className="inline-flex items-center gap-1.5 px-2 py-1 bg-emerald-900/30 text-emerald-400 rounded text-xs font-semibold">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                  Active
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {keys.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          <p>No API keys yet. Generate one to get started!</p>
        </div>
      )}
    </div>
  )
}
