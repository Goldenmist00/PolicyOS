import { AlertTriangle, RefreshCw, XCircle } from "lucide-react"

export default function Problem() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">The Problem</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Insurance data is fragmented across hundreds of providers with incompatible schemas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <AlertTriangle className="w-10 h-10 text-amber-500" />,
              title: "Fragmented Data",
              description: "Each provider uses different field names, structures, and formats for the same data types.",
            },
            {
              icon: <RefreshCw className="w-10 h-10 text-blue-500" />,
              title: "Manual Mapping",
              description: "Teams spend weeks manually mapping provider fields to internal standards.",
            },
            {
              icon: <XCircle className="w-10 h-10 text-red-500" />,
              title: "No Standardization",
              description: "No unified schema means poor data quality and endless data engineering overhead.",
            },
          ].map((item, i) => (
            <div key={i} className="glass p-8 rounded-xl hover:shadow-lg transition-all duration-300">
              <div className="mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
