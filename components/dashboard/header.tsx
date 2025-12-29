"use client"

import { useState } from "react"

export default function DashboardHeader() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-40">
      <div className="flex-1">
        <div
          className={`flex items-center gap-2 bg-slate-100 rounded-lg px-4 py-2 transition-all ${searchOpen ? "w-96" : "w-64"}`}
        >
          <span className="text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="Search providers, forms, mappings..."
            className="bg-transparent flex-1 text-sm text-slate-900 placeholder-slate-500 focus:outline-none"
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setSearchOpen(false)}
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-slate-600 hover:text-slate-900 text-xl">🔔</button>
        <div className="w-1 h-8 bg-slate-200"></div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-bold">
          U
        </div>
      </div>
    </header>
  )
}
