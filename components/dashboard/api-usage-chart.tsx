"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function APIUsageChart() {
  const data = [
    { day: "Mon", usage: 240000 },
    { day: "Tue", usage: 290000 },
    { day: "Wed", usage: 200000 },
    { day: "Thu", usage: 390000 },
    { day: "Fri", usage: 340000 },
    { day: "Sat", usage: 430000 },
    { day: "Sun", usage: 520000 },
  ]

  return (
    <div className="glass p-6 rounded-xl">
      <h3 className="text-xl font-semibold text-slate-900 mb-6">API Usage</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
          <XAxis dataKey="day" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
            }}
          />
          <Line
            type="monotone"
            dataKey="usage"
            stroke="#3e63ff"
            strokeWidth={2}
            dot={{ fill: "#3e63ff", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
