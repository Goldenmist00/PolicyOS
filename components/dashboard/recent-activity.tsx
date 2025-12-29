export default function RecentActivity() {
  const activities = [
    { action: "Uploaded", target: "Pet Insurance Form 2025", time: "2 hours ago", icon: "📤" },
    { action: "Mapped", target: "245 fields in Auto Insurance", time: "4 hours ago", icon: "✓" },
    { action: "Added", target: "New Provider: SafeGuard Insurance", time: "1 day ago", icon: "🏢" },
    { action: "Generated", target: "New API Key for integration", time: "2 days ago", icon: "🔑" },
  ]

  return (
    <div className="glass p-6 rounded-xl">
      <h3 className="text-xl font-semibold text-slate-900 mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-center gap-4 pb-4 border-b border-slate-200 last:border-0">
            <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center text-lg">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900">
                {activity.action} <span className="font-semibold">{activity.target}</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
