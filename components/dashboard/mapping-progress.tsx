export default function MappingProgress() {
  const progress = 99.8

  return (
    <div className="glass p-6 rounded-xl">
      <h3 className="text-lg font-semibold text-slate-900 mb-6">Mapping Progress</h3>

      <div className="mb-6">
        <div className="flex items-end justify-between mb-2">
          <span className="text-sm text-slate-600">Overall Completion</span>
          <span className="text-2xl font-bold text-blue-600">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {[
          { label: "Pet Insurance", value: 100 },
          { label: "Auto Insurance", value: 99 },
          { label: "Health Insurance", value: 98 },
        ].map((item, i) => (
          <div key={i}>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-slate-600">{item.label}</span>
              <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
