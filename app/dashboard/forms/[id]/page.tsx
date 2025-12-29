"use client"

import { useState } from "react"
import Link from "next/link"
import FieldMappingViewer from "@/components/forms/field-mapping-viewer"

export default function FormDetailPage({ params }: { params: { id: string } }) {
  const [selectedField, setSelectedField] = useState<string | null>(null)

  const form = {
    id: params.id,
    provider: "Allstate",
    name: "Auto Insurance Policy Form",
    fields: 156,
    version: "2.1",
    mapped: 98,
    description: "Main auto insurance policy form covering liability, collision, and comprehensive coverage",
    lastUpdated: "2025-01-20",
  }

  const providerFields = [
    {
      group: "Policy Information",
      fields: [
        { id: "p1", name: "policy_number", type: "string", standardField: "policy_id", confidence: 99 },
        { id: "p2", name: "policy_start_date", type: "date", standardField: "coverage_start_date", confidence: 100 },
        { id: "p3", name: "policy_end_date", type: "date", standardField: "coverage_end_date", confidence: 100 },
        { id: "p4", name: "premium_amount", type: "decimal", standardField: "annual_premium", confidence: 98 },
      ],
    },
    {
      group: "Insured Information",
      fields: [
        { id: "i1", name: "policyholder_name", type: "string", standardField: "primary_insured_name", confidence: 100 },
        { id: "i2", name: "policyholder_dob", type: "date", standardField: "primary_insured_dob", confidence: 99 },
        { id: "i3", name: "driver_license", type: "string", standardField: "license_number", confidence: 97 },
      ],
    },
  ]

  return (
    <div className="p-8 space-y-6">
      <Link href="/dashboard/forms" className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
        ← Back to Forms
      </Link>

      <div className="glass p-8 rounded-xl">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{form.name}</h1>
            <p className="text-slate-600 mb-4">{form.description}</p>
            <div className="flex gap-6 text-sm">
              <div>
                <p className="text-slate-500 font-semibold">Provider</p>
                <p className="text-slate-900 font-semibold">{form.provider}</p>
              </div>
              <div>
                <p className="text-slate-500 font-semibold">Total Fields</p>
                <p className="text-slate-900 font-semibold">{form.fields}</p>
              </div>
              <div>
                <p className="text-slate-500 font-semibold">Version</p>
                <p className="text-slate-900 font-semibold">v{form.version}</p>
              </div>
              <div>
                <p className="text-slate-500 font-semibold">Mapping %</p>
                <p className="text-blue-600 font-bold text-lg">{form.mapped}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
            style={{ width: `${form.mapped}%` }}
          />
        </div>
      </div>

      <FieldMappingViewer
        providerFields={providerFields}
        selectedField={selectedField}
        setSelectedField={setSelectedField}
      />
    </div>
  )
}
