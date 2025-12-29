export default function Providers() {
  const providers = ["Allstate", "State Farm", "GEICO", "Nationwide", "Farmers", "Progressive"]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Trusted by Providers</h2>
          <p className="text-slate-600">Integrated with leading insurance companies</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {providers.map((provider, i) => (
            <div
              key={i}
              className="flex items-center justify-center h-16 glass rounded-lg hover:bg-slate-50 transition"
            >
              <span className="font-semibold text-slate-700">{provider}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
