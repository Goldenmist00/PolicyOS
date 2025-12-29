"use client"

import { useState } from "react"
import APIKeysList from "@/components/api-keys/api-keys-list"
import CodeSnippet from "@/components/api-keys/code-snippet"

export default function APIKeysPage() {
  const [apiKeys, setApiKeys] = useState([
    {
      id: 1,
      name: "Production API Key",
      key: "uip_live_1234567890abcdef1234567890abcdef12345678",
      created: "2025-01-15",
      lastUsed: "2025-01-26",
      requests: 245000,
    },
    {
      id: 2,
      name: "Staging Environment",
      key: "uip_test_1234567890abcdef1234567890abcdef12345678",
      created: "2025-01-10",
      lastUsed: "2025-01-25",
      requests: 12500,
    },
    {
      id: 3,
      name: "Development Key",
      key: "uip_dev_abcdefghijklmnopqrstuvwxyz1234567890abcd",
      created: "2025-01-01",
      lastUsed: "2025-01-24",
      requests: 5430,
    },
  ])

  const handleGenerateKey = () => {
    const newKey = {
      id: apiKeys.length + 1,
      name: `API Key ${apiKeys.length + 1}`,
      key: `uip_live_${Math.random().toString(36).substring(2, 50)}`,
      created: new Date().toISOString().split("T")[0],
      lastUsed: "Never",
      requests: 0,
    }
    setApiKeys([...apiKeys, newKey])
  }

  const handleDeleteKey = (id: number) => {
    setApiKeys(apiKeys.filter((key) => key.id !== id))
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">API Keys</h1>
        <p className="text-slate-600">Manage your API credentials and integrations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-6 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Your API Keys</h2>
              <button
                onClick={handleGenerateKey}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-600/30 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>🔐</span>
                Generate New Key
              </button>
            </div>

            <APIKeysList keys={apiKeys} onDelete={handleDeleteKey} />
          </div>

          <CodeSnippet />
        </div>

        <div className="space-y-6">
          <div className="glass p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <span>📖</span>
              Quick Start
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-slate-900 mb-1">1. Get Your API Key</p>
                <p className="text-slate-600">Copy your production API key from the list on the left</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 mb-1">2. Authentication</p>
                <p className="text-slate-600">Include your key in the Authorization header</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 mb-1">3. Make Requests</p>
                <p className="text-slate-600">Use the base URL and endpoints in the docs</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 mb-1">4. Test</p>
                <p className="text-slate-600">Use staging key for testing first</p>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <span>⚠️</span>
              Security Tips
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex gap-2">
                <span>•</span>
                <span>Never share your API keys publicly</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Rotate keys regularly</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Use different keys for different environments</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Monitor usage for unusual activity</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
