import Link from "next/link"

interface Provider {
  id: number
  name: string
  logo: string
  region: string
  vertical: string
  status: string
  mappingPercentage: number
}

export default function ProvidersTable({ providers }: { providers: Provider[] }) {
  return (
    <div className="glass rounded-xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Provider</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Region</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Vertical</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Status</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Mapping</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody>
          {providers.map((provider, i) => (
            <tr
              key={provider.id}
              className={`border-b border-slate-100 last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"} hover:bg-blue-50 transition`}
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-sm">
                    {provider.logo}
                  </div>
                  <span className="font-semibold text-slate-900">{provider.name}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-slate-600">{provider.region}</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm font-semibold">
                  {provider.vertical}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${provider.status === "synced" ? "bg-emerald-600" : "bg-amber-600"}`}
                  ></span>
                  <span className="text-sm font-semibold text-slate-900 capitalize">
                    {provider.status === "synced" ? "Synced" : "Needs Mapping"}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden w-16">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                      style={{ width: `${provider.mappingPercentage}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">{provider.mappingPercentage}%</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Link
                  href={`/dashboard/providers/${provider.id}`}
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                >
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
