"use client"

import { useState } from "react"
import Link from "next/link"
import ProvidersTable from "@/components/providers/providers-table"
import ProvidersFilters from "@/components/providers/providers-filters"

export default function ProvidersPage() {
  const [filters, setFilters] = useState({
    vertical: "all",
    region: "all",
    status: "all",
  })

  const providers = [
    {
      id: 1,
      name: "Allstate",
      logo: "🏢",
      region: "US",
      vertical: "Auto",
      status: "synced",
      mappingPercentage: 100,
    },
    {
      id: 2,
      name: "State Farm",
      logo: "🏢",
      region: "US",
      vertical: "Home",
      status: "synced",
      mappingPercentage: 98,
    },
    {
      id: 3,
      name: "GEICO",
      logo: "🏢",
      region: "US",
      vertical: "Auto",
      status: "needs-mapping",
      mappingPercentage: 45,
    },
    {
      id: 4,
      name: "Nationwide",
      logo: "🏢",
      region: "US",
      vertical: "Life",
      status: "synced",
      mappingPercentage: 99,
    },
    {
      id: 5,
      name: "Progressive",
      logo: "🏢",
      region: "US",
      vertical: "Pet",
      status: "synced",
      mappingPercentage: 100,
    },
    {
      id: 6,
      name: "Farmers Insurance",
      logo: "🏢",
      region: "US",
      vertical: "Home",
      status: "needs-mapping",
      mappingPercentage: 62,
    },
  ]

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Providers</h1>
          <p className="text-slate-600 mt-1">Manage and sync insurance providers</p>
        </div>
        <Link
          href="/dashboard/providers/add"
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 transform hover:-translate-y-0.5"
        >
          + Add Provider
        </Link>
      </div>

      <ProvidersFilters filters={filters} setFilters={setFilters} />
      <ProvidersTable providers={providers} />
    </div>
  )
}
