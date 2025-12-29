import { Check, Zap } from "lucide-react"

export default function Solution() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Solution</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Universal schema with AI-powered intelligent field mapping
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="space-y-6">
              {[
                {
                  title: "Unified Schema",
                  description: "One standardized schema for all insurance data types across all verticals.",
                },
                {
                  title: "AI Field Mapping",
                  description: "Machine learning models automatically map provider fields with 99.8% accuracy.",
                },
                {
                  title: "Real-time Sync",
                  description: "Keep data synchronized across providers with zero manual intervention.",
                },
                {
                  title: "Developer API",
                  description: "Simple REST and WebSocket APIs for seamless integration into any platform.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-mint-400 to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-slate-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-dark p-8 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <Zap className="w-24 h-24 text-yellow-400" />
              </div>
              <p className="text-white text-lg font-semibold">AI Data Mapping Engine</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
