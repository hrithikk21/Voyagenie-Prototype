export default function StepIndicator({ steps, current }) {
  return (
    <div className="flex items-center justify-between max-w-2xl mx-auto mb-14">
      {steps.map((s, i) => {
        const isDone = i < current
        const isActive = i === current
        return (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`grid place-items-center w-10 h-10 rounded-full text-sm font-semibold transition-colors duration-300 ${
                  isDone
                    ? 'bg-ocean-gradient text-white'
                    : isActive
                    ? 'bg-white border-2 border-ocean-500 text-ocean-700 shadow-soft'
                    : 'bg-white border border-ocean-100 text-ink-500'
                }`}
              >
                {i + 1}
              </div>
              <span className={`text-[11px] font-medium whitespace-nowrap ${isActive ? 'text-ocean-800' : 'text-ink-500'}`}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 flex-1 mx-2 mb-5 rounded-full transition-colors duration-500 ${isDone ? 'bg-ocean-500' : 'bg-ocean-100'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
