"use client"

import { useState, useEffect } from "react"

interface AIAssistantProps {
  message: string
  isLoading: boolean
}

export default function AIAssistant({ message, isLoading }: AIAssistantProps) {
  const [messages, setMessages] = useState<Array<{ role: "assistant" | "user"; text: string }>>([
    {
      role: "assistant",
      text: "Hello! I'm your AI mapping assistant. Upload a form or paste JSON data, and I'll automatically suggest field mappings to our standardized schema. I can handle complex mappings and explain my confidence levels.",
    },
  ])

  useEffect(() => {
    if (message && message !== messages[messages.length - 1]?.text) {
      setMessages((prev) => [...prev, { role: "assistant", text: message }])
    }
  }, [message])

  const suggestions = [
    "How confident are you about this mapping?",
    "Can you explain why this field maps there?",
    "Show me similar mappings from other providers",
  ]

  return (
    <div className="glass p-6 rounded-xl flex flex-col h-full max-h-[600px]">
      <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <span>🤖</span>
        AI Assistant
      </h2>

      <div className="flex-1 overflow-y-auto mb-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "assistant" ? "justify-start" : "justify-end"}`}>
            <div
              className={`max-w-xs px-4 py-3 rounded-lg ${
                msg.role === "assistant" ? "bg-blue-100 text-blue-900" : "bg-slate-200 text-slate-900"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-slate-600">
            <span className="animate-spin">⚙️</span>
            <span className="text-sm">Processing...</span>
          </div>
        )}
      </div>

      {!isLoading && (
        <div className="space-y-2">
          {suggestions.map((suggestion, i) => (
            <button
              key={i}
              className="w-full text-left px-3 py-2 text-xs bg-slate-100 text-slate-700 rounded hover:bg-slate-200 transition font-semibold"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          placeholder="Ask me anything..."
          className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Send</button>
      </div>
    </div>
  )
}
