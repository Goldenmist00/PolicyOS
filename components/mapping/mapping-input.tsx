"use client"

import { useState } from "react"

interface MappingInputProps {
  inputData: string
  setInputData: (data: string) => void
  onMap: () => void
  loading: boolean
}

export default function MappingInput({ inputData, setInputData, onMap, loading }: MappingInputProps) {
  const [inputMode, setInputMode] = useState<"form" | "json" | "manual">("form")

  return (
    <div className="space-y-6">
      <div className="glass p-6 rounded-xl">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Input Method</h2>

        <div className="flex gap-3 mb-6">
          {[
            { id: "form", label: "Upload Form", icon: "📄" },
            { id: "json", label: "Paste JSON", icon: "{}" },
            { id: "manual", label: "Manual Entry", icon: "✏️" },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setInputMode(mode.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${
                inputMode === mode.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-900 hover:bg-slate-200"
              }`}
            >
              <span>{mode.icon}</span>
              {mode.label}
            </button>
          ))}
        </div>

        {inputMode === "form" && (
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-600 transition cursor-pointer">
            <div className="text-4xl mb-3">📤</div>
            <p className="font-semibold text-slate-900 mb-1">Drop your form here</p>
            <p className="text-sm text-slate-600">or click to browse (PDF, XLSX, CSV)</p>
          </div>
        )}

        {inputMode === "json" && (
          <textarea
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
            placeholder={`{
  "fields": [
    {"name": "policy_number", "type": "string"},
    {"name": "policyholder_name", "type": "string"}
  ]
}`}
            className="w-full h-48 px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          />
        )}

        {inputMode === "manual" && (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Field Name</label>
              <input
                type="text"
                placeholder="e.g., policyholder_first_name"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Field Type</label>
              <select className="w-full px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                <option>string</option>
                <option>number</option>
                <option>date</option>
                <option>boolean</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onMap}
        disabled={loading}
        className="w-full py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="animate-spin">⚙️</span>
            Analyzing Fields...
          </>
        ) : (
          <>
            <span>🤖</span>
            Start AI Mapping
          </>
        )}
      </button>
    </div>
  )
}
