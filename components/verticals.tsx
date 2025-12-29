import { PawPrint, Car, Stethoscope, Home, Heart } from "lucide-react"

export default function Verticals() {
  const verticals = [
    { name: "Pet Insurance", color: "from-amber-400 to-orange-500", icon: <PawPrint className="w-12 h-12 text-amber-500" /> },
    { name: "Auto Insurance", color: "from-blue-400 to-cyan-500", icon: <Car className="w-12 h-12 text-blue-500" /> },
    { name: "Health Insurance", color: "from-emerald-400 to-teal-500", icon: <Stethoscope className="w-12 h-12 text-emerald-500" /> },
    { name: "Home Insurance", color: "from-yellow-400 to-amber-500", icon: <Home className="w-12 h-12 text-yellow-500" /> },
    { name: "Life Insurance", color: "from-rose-400 to-red-500", icon: <Heart className="w-12 h-12 text-rose-500" /> },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Supported Verticals</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">One schema, all insurance types</p>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {verticals.map((vertical, i) => (
            <div
              key={i}
              className="group glass p-8 rounded-xl text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center"
            >
              <div className="mb-4">{vertical.icon}</div>
              <h3 className="font-semibold text-slate-900">{vertical.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
