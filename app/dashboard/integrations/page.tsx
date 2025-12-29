"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Webhook, Database, Shield } from "lucide-react"

const integrations = [
  {
    name: "Webhooks",
    description: "Receive real-time notifications when mappings complete",
    icon: Webhook,
    status: "connected",
    configured: true,
  },
  {
    name: "Database Sync",
    description: "Automatically sync mapped data to your database",
    icon: Database,
    status: "connected",
    configured: true,
  },
  {
    name: "OAuth 2.0",
    description: "Secure third-party application integrations",
    icon: Shield,
    status: "available",
    configured: false,
  },
]

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Integrations</h1>
          <p className="text-gray-600">Connect external services and manage webhooks</p>
        </div>

        <div className="space-y-6">
          {integrations.map((integration) => {
            const Icon = integration.icon
            return (
              <Card
                key={integration.name}
                className="border border-gray-200 shadow-lg backdrop-blur-sm bg-white/90 p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{integration.name}</h3>
                      <p className="text-gray-600 text-sm">{integration.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        integration.status === "connected" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {integration.status === "connected" ? "Connected" : "Available"}
                    </div>

                    <Button
                      variant={integration.configured ? "outline" : "default"}
                      className={integration.configured ? "" : "bg-blue-500 hover:bg-blue-600"}
                    >
                      {integration.configured ? "Configure" : "Connect"}
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Webhook Configuration */}
        <Card className="border border-gray-200 shadow-lg backdrop-blur-sm bg-white/90 p-8 mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Webhook Configuration</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Webhook URL</label>
              <input
                type="text"
                placeholder="https://your-api.com/webhooks/mapping"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Events</h3>
              <div className="space-y-3">
                {[
                  { label: "Mapping Completed", value: "mapping.completed" },
                  { label: "Provider Added", value: "provider.added" },
                  { label: "Form Updated", value: "form.updated" },
                ].map((event) => (
                  <label key={event.value} className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-blue-500" />
                    <span className="text-gray-700">{event.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <Button className="bg-blue-500 hover:bg-blue-600">Save Configuration</Button>
              <Button variant="outline">Test Webhook</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
