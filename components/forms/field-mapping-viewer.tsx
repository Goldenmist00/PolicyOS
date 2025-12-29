"use client"

import { useState } from "react"

interface Field {
  id: string
  name: string
  type: string
  standardField: string
  confidence: number
}

interface FieldGroup {
  group: string
  fields: Field[]
}

interface FieldMappingViewerProps {
  providerFields: FieldGroup[]
  selectedField: string | null
  setSelectedField: (field: string | null) => void
}

export default function FieldMappingViewer({
  providerFields,
  selectedField,
  setSelectedField,
}: FieldMappingViewerProps) {
  const [expandedGroup, setExpandedGroup] = useState(0)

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
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">Field Mappings</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="glass p-6 rounded-xl space-y-2">
          <h3 className="font-semibold text-slate-900 mb-4">Provider Fields</h3>
          {providerFields.map((group, groupIdx) => (
            <div key={groupIdx}>
              <button
                onClick={() => setExpandedGroup(expandedGroup === groupIdx ? -1 : groupIdx)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 rounded-lg transition font-semibold text-slate-900"
              >
                {group.group}
                <span className="text-xl">{expandedGroup === groupIdx ? "▼" : "▶"}</span>
              </button>

              {expandedGroup === groupIdx && (
                <div className="space-y-2 pl-4">
                  {group.fields.map((field) => (
                    <button
                      key={field.id}
                      onClick={() => setSelectedField(field.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition ${
                        selectedField === field.id
                          ? "bg-blue-100 border-2 border-blue-600"
                          : "hover:bg-slate-50 border border-slate-200"
                      }`}
                    >
                      <div className="font-mono text-sm font-semibold text-slate-900">{field.name}</div>
                      <div className="text-xs text-slate-500 mt-1">{field.type}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="glass p-6 rounded-xl">
          <h3 className="font-semibold text-slate-900 mb-4">Standard Mappings</h3>
          {selectedField ? (
            (() => {
              let selectedFieldData: Field | undefined
              for (const group of providerFields) {
                const f = group.fields.find((f) => f.id === selectedField)
                if (f) {
                  selectedFieldData = f
                  break
                }
              }

              return selectedFieldData ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-600 font-semibold uppercase mb-1">Provider Field</p>
                    <p className="font-mono font-bold text-slate-900">{selectedFieldData.name}</p>
                  </div>

                  <div className="h-12 relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-0.5 bg-slate-200"></div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-600">
                        MAPS TO
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-600 font-semibold uppercase mb-1">Standard Field</p>
                    <p className="font-mono font-bold text-slate-900">{selectedFieldData.standardField}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-600 font-semibold uppercase mb-2">Confidence Score</p>
                    <div
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${getConfidenceBadge(selectedFieldData.confidence)}`}
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br {getConfidenceColor(selectedFieldData.confidence)} flex items-center justify-center text-white text-xs font-bold">
                        {selectedFieldData.confidence}
                      </div>
                      <span className="font-semibold">{selectedFieldData.confidence}%</span>
                    </div>
                  </div>

                  <button className="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
                    Confirm Mapping
                  </button>
                </div>
              ) : null
            })()
          ) : (
            <div className="flex items-center justify-center h-96 text-slate-500 text-center">
              <p>Select a provider field to view its mapping</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
