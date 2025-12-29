import Link from "next/link"

interface FormCardProps {
  id: number
  provider: string
  name: string
  fields: number
  version: string
  mapped: number
  verticals: string[]
  color: string
  lastUpdated: string
}

export default function FormCard({
  id,
  provider,
  name,
  fields,
  version,
  mapped,
  verticals,
  color,
  lastUpdated,
}: FormCardProps) {
  return (
    <Link href={`/dashboard/forms/${id}`}>
      <div className="glass p-6 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center text-xl`}>
            📋
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-sky-100 rounded-full">
            <span className="w-2 h-2 bg-sky-600 rounded-full"></span>
            <span className="text-xs font-semibold text-sky-700">Active</span>
          </div>
        </div>

        <h3 className="font-semibold text-slate-900 mb-1 line-clamp-2">{name}</h3>
        <p className="text-sm text-slate-600 mb-4">{provider}</p>

        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-600 font-semibold">{fields} Fields</span>
            <span className="text-xs text-slate-600">v{version}</span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-slate-600 font-semibold">Mapping</span>
              <span className="text-xs font-bold text-blue-600">{mapped}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                style={{ width: `${mapped}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-3">
          {verticals.map((v) => (
            <span key={v} className="text-xs px-2 py-1 bg-slate-100 text-slate-700 rounded font-semibold">
              {v}
            </span>
          ))}
        </div>

        <p className="text-xs text-slate-500">Updated {lastUpdated}</p>
      </div>
    </Link>
  )
}
