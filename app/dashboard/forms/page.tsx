"use client"

import Link from "next/link"
import FormCard from "@/components/forms/form-card"

export default function FormsPage() {
  const forms = [
    {
      id: 1,
      provider: "Allstate",
      name: "Auto Insurance Form",
      fields: 156,
      version: "2.1",
      mapped: 98,
      verticals: ["Auto"],
      color: "from-blue-400 to-cyan-400",
      lastUpdated: "2025-01-20",
    },
    {
      id: 2,
      provider: "State Farm",
      name: "Homeowners Policy",
      fields: 112,
      version: "1.8",
      mapped: 100,
      verticals: ["Home"],
      color: "from-amber-400 to-orange-500",
      lastUpdated: "2025-01-15",
    },
    {
      id: 3,
      provider: "GEICO",
      name: "Auto Quote Form",
      fields: 89,
      version: "1.5",
      mapped: 76,
      verticals: ["Auto"],
      color: "from-emerald-400 to-teal-500",
      lastUpdated: "2025-01-18",
    },
    {
      id: 4,
      provider: "Nationwide",
      name: "Life Insurance Form",
      fields: 134,
      version: "2.0",
      mapped: 95,
      verticals: ["Life"],
      color: "from-rose-400 to-red-500",
      lastUpdated: "2025-01-10",
    },
    {
      id: 5,
      provider: "Progressive",
      name: "Pet Insurance",
      fields: 78,
      version: "1.3",
      mapped: 100,
      verticals: ["Pet"],
      color: "from-purple-400 to-pink-500",
      lastUpdated: "2025-01-22",
    },
    {
      id: 6,
      provider: "Farmers",
      name: "Health Coverage Form",
      fields: 201,
      version: "3.1",
      mapped: 88,
      verticals: ["Health"],
      color: "from-cyan-400 to-blue-500",
      lastUpdated: "2025-01-19",
    },
  ]

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Forms</h1>
          <p className="text-slate-600 mt-1">Manage insurance forms across all verticals</p>
        </div>
        <Link
          href="/dashboard/providers"
          className="px-6 py-3 border-2 border-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-50 transition"
        >
          Upload New Form
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms.map((form) => (
          <FormCard key={form.id} form={form} />
        ))}
      </div>
    </div>
  )
}
