"use client"

import StatCard from "@/components/dashboard/stat-card"
import RecentActivity from "@/components/dashboard/recent-activity"
import MappingProgress from "@/components/dashboard/mapping-progress"
import APIUsageChart from "@/components/dashboard/api-usage-chart"

export default function DashboardHome() {
  const stats = [
    {
      title: "Total Providers",
      value: "24",
      change: "+3",
      icon: "🏢",
      color: "from-blue-400 to-cyan-400",
    },
    {
      title: "Forms Uploaded",
      value: "156",
      change: "+12",
      icon: "📋",
      color: "from-indigo-400 to-purple-400",
    },
    {
      title: "Mapped Fields",
      value: "99.8%",
      change: "+0.2%",
      icon: "✓",
      color: "from-emerald-400 to-teal-400",
    },
    {
      title: "API Usage",
      value: "2.4M",
      change: "+340K",
      icon: "⚡",
      color: "from-amber-400 to-orange-400",
    },
  ]

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Welcome back to your data hub</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <APIUsageChart />
        </div>
        <div>
          <MappingProgress />
        </div>
      </div>

      <RecentActivity />
    </div>
  )
}
