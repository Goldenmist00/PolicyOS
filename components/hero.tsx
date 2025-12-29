"use client"

import { useEffect, useRef } from "react"

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
    }> = []

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      })
    }

    const animate = () => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.01)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.fillStyle = `rgba(62, 99, 255, ${p.opacity})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    animate()
  }, [])

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 bg-gradient-to-b from-sky-50 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-sky-100 rounded-full border border-sky-200 animate-slide-up">
          <span className="text-sm font-medium text-blue-600">The Universal Insurance Platform</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight animate-slide-up max-w-4xl mx-auto">
          The{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500">
            Universal Insurance
          </span>{" "}
          Data Standard
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up">
          Unified insurance data schema with AI-powered field mapping. Connect provider data, standardize formats, and
          extract insights in minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up">
          <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 transform hover:-translate-y-1">
            Start for Free
          </button>
          <button className="px-8 py-4 border-2 border-slate-200 text-slate-900 rounded-full font-semibold text-lg hover:border-slate-400 hover:bg-slate-50 transition-all duration-200">
            View Docs
          </button>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-6 mt-20 pt-12 border-t border-slate-200 animate-slide-up">
          {[
            { label: "Providers", value: "500+" },
            { label: "Verticals", value: "5" },
            { label: "Forms", value: "10K+" },
            { label: "Fields Mapped", value: "99.8%" },
            { label: "API Calls", value: "100M+" },
            { label: "Uptime", value: "99.99%" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-xs md:text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
