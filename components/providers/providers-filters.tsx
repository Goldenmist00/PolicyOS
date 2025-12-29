"use client"

interface FiltersProps {
  filters: {
    vertical: string
    region: string
    status: string
  }
  setFilters: (filters: any) => void
}

export default function ProvidersFilters({ filters, setFilters }: FiltersProps) {
  const handleFilterChange = (key: string, value: string) => {
    setFilters({ ...filters, [key]: value })
  }

  return (
    <div className="flex gap-3">
      {[
        { label: "Vertical", key: "vertical", options: ["Auto", "Home", "Pet", "Life", "Health"] },
        { label: "Region", key: "region", options: ["US", "CA", "MX", "EU"] },
        { label: "Status", key: "status", options: ["Synced", "Needs Mapping", "Offline"] },
      ].map((filter) => (
        <select
          key={filter.key}
          value={filters[filter.key as keyof typeof filters]}
          onChange={(e) => handleFilterChange(filter.key, e.target.value)}
          className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="all">{filter.label}: All</option>
          {filter.options.map((opt) => (
            <option key={opt} value={opt.toLowerCase()}>
              {opt}
            </option>
          ))}
        </select>
      ))}
    </div>
  )
}
