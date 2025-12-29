"use client"

import { useState } from "react"
import AIAssistant from "@/components/mapping/ai-assistant"
import MappingInput from "@/components/mapping/mapping-input"
import MappingResults from "@/components/mapping/mapping-results"

export default function MappingPage() {
  const [inputData, setInputData] = useState("")
  const [mappingResults, setMappingResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [assistantMessage, setAssistantMessage] = useState("")

  const handleMapFields = async () => {
    setLoading(true)
    setAssistantMessage("Analyzing your fields with AI...")

    setTimeout(() => {
      const mockResults = [
        {
          providerField: "policy_number",
          standardField: "policy_id",
          confidence: 99,
          explanation: "Direct match with insurance policy identifier standard",
        },
        {
          providerField: "policyholder_name",
          standardField: "primary_insured_name",
          confidence: 98,
          explanation: "Strong semantic match with primary insured name field",
        },
        {
          providerField: "coverage_type",
          standardField: "policy_type",
          confidence: 95,
          explanation: "Matches coverage classification standard",
        },
      ]

      setMappingResults(mockResults)
      setAssistantMessage(
        "I found 3 fields ready for mapping! All show high confidence scores. Would you like me to apply these mappings or would you like to review them first?",
      )
      setLoading(false)
    }, 2000)
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Smart Mapping Assistant</h1>
        <p className="text-slate-600">AI-powered field mapping with real-time suggestions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <MappingInput inputData={inputData} setInputData={setInputData} onMap={handleMapFields} loading={loading} />

          {mappingResults.length > 0 && <MappingResults results={mappingResults} loading={loading} />}
        </div>

        <AIAssistant message={assistantMessage} isLoading={loading} />
      </div>
    </div>
  )
}
