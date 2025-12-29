"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, TrendingUp } from "lucide-react"

const invoices = [
  {
    id: "INV-2024-001",
    date: "January 15, 2024",
    amount: "$499.00",
    status: "Paid",
  },
  {
    id: "INV-2023-012",
    date: "December 15, 2023",
    amount: "$499.00",
    status: "Paid",
  },
  {
    id: "INV-2023-011",
    date: "November 15, 2023",
    amount: "$499.00",
    status: "Paid",
  },
  {
    id: "INV-2023-010",
    date: "October 15, 2023",
    amount: "$499.00",
    status: "Paid",
  },
]

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-12">Billing</h1>

        {/* Current Subscription */}
        <Card className="border border-gray-200 shadow-lg backdrop-blur-sm bg-white/90 p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Current Subscription</h2>
              <p className="text-gray-600">Professional Plan</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-900">$499</p>
              <p className="text-sm text-gray-600">/month</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Next Billing Date</p>
              <p className="text-lg font-semibold text-gray-900">February 15, 2024</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <p className="text-lg font-semibold text-green-600">Active</p>
            </div>
            <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
              <p className="text-sm text-gray-600 mb-1">Auto-Renewal</p>
              <p className="text-lg font-semibold text-gray-900">Enabled</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button className="bg-blue-500 hover:bg-blue-600">Change Plan</Button>
            <Button variant="outline">Update Payment Method</Button>
          </div>
        </Card>

        {/* Usage Stats */}
        <Card className="border border-gray-200 shadow-lg backdrop-blur-sm bg-white/90 p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold text-gray-900">Current Usage</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Providers", value: "23/Unlimited", percent: 0 },
              { label: "Forms Processed", value: "2,450/Unlimited", percent: 0 },
              { label: "API Calls", value: "145,230/1M", percent: 14.5 },
              { label: "Storage", value: "2.3GB/50GB", percent: 4.6 },
            ].map((stat, i) => (
              <div key={i} className="p-4 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
                <p className="text-lg font-semibold text-gray-900 mb-3">{stat.value}</p>
                {stat.percent > 0 && (
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${stat.percent}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Invoices */}
        <Card className="border border-gray-200 shadow-lg backdrop-blur-sm bg-white/90 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Invoice History</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Invoice ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-medium text-gray-900">{invoice.id}</td>
                    <td className="py-4 px-4 text-gray-600">{invoice.date}</td>
                    <td className="py-4 px-4 font-semibold text-gray-900">{invoice.amount}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <button className="text-blue-500 hover:text-blue-600 transition-colors">
                        <Download className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
