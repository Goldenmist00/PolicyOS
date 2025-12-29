"use client"

interface Form {
  id: number
  name: string
  fields: number
  version: string
  updated: string
  mapped: number
}

interface ProviderTabsProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  forms: Form[]
}

export default function ProviderTabs({ activeTab, setActiveTab, forms }: ProviderTabsProps) {
  return (
    <div>
      <div className="flex gap-1 border-b border-slate-200 mb-6">
        {["forms", "mappings", "data"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold text-sm transition border-b-2 -mb-1 ${
              activeTab === tab
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === "forms" && (
        <div className="space-y-3">
          {forms.map((form) => (
            <div key={form.id} className="glass p-6 rounded-xl hover:shadow-lg transition">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">{form.name}</h3>
                  <p className="text-sm text-slate-600">
                    {form.fields} fields • v{form.version} • Updated {form.updated}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">{form.mapped}%</p>
                  <p className="text-xs text-slate-600">mapped</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "mappings" && (
        <div className="glass p-8 rounded-xl text-center">
          <p className="text-slate-600">Mapping details coming soon</p>
        </div>
      )}

      {activeTab === "data" && (
        <div className="glass p-8 rounded-xl text-center">
          <p className="text-slate-600">Raw data view coming soon</p>
        </div>
      )}
    </div>
  )
}
