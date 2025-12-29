"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Bell, Lock, Users, CreditCard, LogOut } from "lucide-react"

const settingsSections = [
  { id: "profile", label: "Profile", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "billing", label: "Billing", icon: CreditCard },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-12">Settings</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-2">
              {settingsSections.map((section) => {
                const Icon = section.icon
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      activeSection === section.id
                        ? "bg-blue-500 text-white shadow-lg"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{section.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <Card className="border border-gray-200 shadow-lg backdrop-blur-sm bg-white/90">
              <div className="p-8">
                {/* Profile Section */}
                {activeSection === "profile" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <Input type="text" defaultValue="Sarah" className="w-full" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <Input type="text" defaultValue="Johnson" className="w-full" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <Input type="email" defaultValue="sarah@insurtech.com" className="w-full" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                      <Input type="text" defaultValue="DataFlow Insurance" className="w-full" />
                    </div>

                    <div className="flex gap-4">
                      <Button className="bg-blue-500 hover:bg-blue-600">Save Changes</Button>
                      <Button variant="outline">Cancel</Button>
                    </div>
                  </div>
                )}

                {/* Notifications Section */}
                {activeSection === "notifications" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Notification Preferences</h2>
                    </div>

                    <div className="space-y-4">
                      {[
                        {
                          title: "Mapping Completed",
                          desc: "Get notified when AI mapping finishes",
                        },
                        {
                          title: "Provider Updates",
                          desc: "New provider schemas available",
                        },
                        {
                          title: "API Alerts",
                          desc: "Rate limit and error notifications",
                        },
                        {
                          title: "Billing Updates",
                          desc: "Invoice and subscription changes",
                        },
                      ].map((notif, i) => (
                        <div
                          key={i}
                          className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div>
                            <h3 className="font-medium text-gray-900">{notif.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{notif.desc}</p>
                          </div>
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-5 h-5 rounded border-gray-300 text-blue-500"
                          />
                        </div>
                      ))}
                    </div>

                    <Button className="bg-blue-500 hover:bg-blue-600">Save Preferences</Button>
                  </div>
                )}

                {/* Security Section */}
                {activeSection === "security" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Security Settings</h2>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 border border-gray-200 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-2">Password</h3>
                        <p className="text-sm text-gray-600 mb-4">Last changed 3 months ago</p>
                        <Button variant="outline">Change Password</Button>
                      </div>

                      <div className="p-4 border border-gray-200 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-2">Two-Factor Authentication</h3>
                        <p className="text-sm text-gray-600 mb-4">Add an extra layer of security to your account</p>
                        <Button variant="outline">Enable 2FA</Button>
                      </div>

                      <div className="p-4 border border-gray-200 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-2">Active Sessions</h3>
                        <p className="text-sm text-gray-600 mb-4">1 active session from Chrome on macOS</p>
                        <Button variant="outline">Sign Out All Sessions</Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Billing Section */}
                {activeSection === "billing" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Billing & Subscription</h2>
                    </div>

                    <div className="p-6 border border-green-200 bg-green-50 rounded-lg">
                      <h3 className="font-medium text-green-900 mb-2">Current Plan: Professional</h3>
                      <p className="text-sm text-green-700">$499/month • Renews on January 15, 2024</p>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 border border-gray-200 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-3">Payment Method</h3>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                            VISA
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Visa ending in 4242</p>
                            <p className="text-sm text-gray-600">Expires 12/2025</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Update Payment Method
                        </Button>
                      </div>

                      <div className="p-4 border border-gray-200 rounded-lg">
                        <h3 className="font-medium text-gray-900 mb-3">Billing History</h3>
                        <Button variant="outline" size="sm">
                          View Invoices
                        </Button>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200 space-y-4">
                      <Button variant="outline" className="text-red-600 hover:bg-red-50 w-full bg-transparent">
                        <LogOut className="w-4 h-4 mr-2" />
                        Downgrade Plan
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
