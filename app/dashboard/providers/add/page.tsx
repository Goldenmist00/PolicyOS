"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"

export default function AddProviderPage() {
  const [formData, setFormData] = useState({
    name: "",
    region: "",
    verticals: [] as string[],
  })

  const verticals = ["Auto", "Home", "Pet", "Life", "Health"]
  const regions = ["US", "CA", "MX", "EU", "APAC"]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const toggleVertical = (vertical: string) => {
    setFormData((prev) => ({
      ...prev,
      verticals: prev.verticals.includes(vertical)
        ? prev.verticals.filter((v) => v !== vertical)
        : [...prev.verticals, vertical],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Provider added:", formData)
  }

  return (
    <div className="p-8 space-y-6">
      <Link href="/dashboard/providers" className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
        ← Back to Providers
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Add New Provider</h1>
        <p className="text-slate-600">Add a new insurance provider to your platform</p>
      </div>

      <form onSubmit={handleSubmit} className="glass p-8 rounded-xl max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">Provider Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., SafeGuard Insurance"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">Primary Region</label>
          <select
            name="region"
            value={formData.region}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
          >
            <option value="">Select a region</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">Insurance Verticals</label>
          <div className="grid grid-cols-2 gap-3">
            {verticals.map((vertical) => (
              <button
                key={vertical}
                type="button"
                onClick={() => toggleVertical(vertical)}
                className={`px-4 py-3 rounded-lg font-semibold transition ${
                  formData.verticals.includes(vertical)
                    ? "bg-blue-600 text-white border-2 border-blue-600"
                    : "bg-slate-100 text-slate-900 border-2 border-slate-200 hover:border-slate-300"
                }`}
              >
                {vertical}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-6">
          <button
            type="submit"
            className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Add Provider
          </button>
          <Link
            href="/dashboard/providers"
            className="flex-1 py-3 border-2 border-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-50 transition text-center"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
