"use client"

import { useState } from "react"

export default function CodeSnippet() {
  const [selectedLanguage, setSelectedLanguage] = useState("curl")

  const snippets = {
    curl: `curl -X POST https://api.insurtech.io/v1/map-fields \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "provider_id": "allstate",
    "fields": [
      {"name": "policy_number", "type": "string"},
      {"name": "coverage_type", "type": "string"}
    ]
  }'`,
    javascript: `const response = await fetch('https://api.insurtech.io/v1/map-fields', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    provider_id: 'allstate',
    fields: [
      {name: 'policy_number', type: 'string'},
      {name: 'coverage_type', type: 'string'}
    ]
  })
});

const data = await response.json();`,
    python: `import requests

headers = {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
}

payload = {
    'provider_id': 'allstate',
    'fields': [
        {'name': 'policy_number', 'type': 'string'},
        {'name': 'coverage_type', 'type': 'string'}
    ]
}

response = requests.post(
    'https://api.insurtech.io/v1/map-fields',
    headers=headers,
    json=payload
)

data = response.json()`,
  }

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code)
  }

  return (
    <div className="glass p-6 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Example Request</h3>
        <div className="flex gap-2">
          {Object.keys(snippets).map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`px-3 py-1 rounded text-sm font-semibold transition ${
                selectedLanguage === lang ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              {lang.charAt(0).toUpperCase() + lang.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <pre className="bg-slate-900 p-4 rounded-lg text-slate-100 text-xs overflow-x-auto font-mono leading-relaxed">
          {snippets[selectedLanguage as keyof typeof snippets]}
        </pre>
        <button
          onClick={() => copyToClipboard(snippets[selectedLanguage as keyof typeof snippets])}
          className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded hover:bg-blue-700 transition"
        >
          Copy
        </button>
      </div>

      <div className="mt-4 p-3 bg-slate-800 rounded border border-slate-700">
        <p className="text-xs text-slate-300">
          <span className="font-semibold text-slate-200">Base URL:</span> https://api.insurtech.io/v1
        </p>
        <p className="text-xs text-slate-300 mt-1">
          <span className="font-semibold text-slate-200">Authentication:</span> Include API key in Authorization header
        </p>
      </div>
    </div>
  )
}
