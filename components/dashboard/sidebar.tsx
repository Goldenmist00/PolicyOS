"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  const menuItems = [
    { icon: "📊", label: "Dashboard", href: "/dashboard" },
    { icon: "🏢", label: "Providers", href: "/dashboard/providers" },
    { icon: "📋", label: "Forms", href: "/dashboard/forms" },
    { icon: "🤖", label: "Mapping AI", href: "/dashboard/mapping" },
    { icon: "🔑", label: "API Keys", href: "/dashboard/api-keys" },
    { icon: "⚙️", label: "Settings", href: "/dashboard/settings" },
    { icon: "💳", label: "Billing", href: "/dashboard/billing" },
  ]

  return (
    <aside
      className={`${collapsed ? "w-20" : "w-64"} bg-gradient-to-b from-indigo-900 to-slate-900 border-r border-indigo-800 transition-all duration-300 flex flex-col`}
    >
      <div className="p-6 flex items-center justify-between">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-slate-900 font-bold text-sm">
              I
            </div>
            <span className="font-bold text-white">Insurtech</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-white hover:bg-indigo-800 p-2 rounded transition"
        >
          ☰
        </button>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive ? "bg-blue-600 text-white" : "text-indigo-100 hover:bg-indigo-800"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-indigo-800">
        <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-500 transition">
          {collapsed ? "👤" : "Sign Out"}
        </button>
      </div>
    </aside>
  )
}
