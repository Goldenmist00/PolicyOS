"use client"

import { useState } from "react"
import Link from "next/link"
import ProviderTabs from "@/components/providers/provider-tabs"

export default function ProviderDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("forms")

  const provider = {
    id: params.id,
    name: "Allstate Insurance",
    logo: "🏢",
    description: "Leading insurance provider with coverage across all verticals",
    regions: ["US", "CA", "MX"],
    verticals: ["Auto", "Home", "Life"],
    status: "synced",
    synced_at: "2025-01-26",
  }

  const forms = [
    { id: 1, name: "Auto Policy Form", fields: 156, version: "2.1", updated: "2025-01-20", mapped: 98 },
    { id: 2, name: "Homeowners Form", fields: 112, version: "1.8", updated: "2025-01-15", mapped: 100 },
    { id: 3, name: "Life Insurance Form", fields: 89, version: "1.2", updated: "2025-01-10", mapped: 95 },
  ]

  return (
    <div className="p-8 space-y-6">
      <Link href="/dashboard/providers" className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
        ← Back to Providers
      </Link>

      <div className="glass p-8 rounded-xl">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-4xl">
              {provider.logo}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{provider.name}</h1>
              <p className="text-slate-600 mb-4">{provider.description}</p>
              <div className="flex gap-4 mb-4">
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Regions</p>
                  <p className="text-sm font-semibold text-slate-900">{provider.regions.join(", ")}</p>
                </div>
                <div className="w-px bg-slate-200"></div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Verticals</p>
                  <p className="text-sm font-semibold text-slate-900">{provider.verticals.join(", ")}</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 rounded-full">
                <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
                <span className="text-sm font-semibold text-emerald-700">Synced</span>
              </div>
            </div>
          </div>
          <button className="px-6 py-2 border-2 border-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-50 transition">
            Edit Provider
          </button>
        </div>
      </div>

      <ProviderTabs activeTab={activeTab} setActiveTab={setActiveTab} forms={forms} />
    </div>
  )
}
