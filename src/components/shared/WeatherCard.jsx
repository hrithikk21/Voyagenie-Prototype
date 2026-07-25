import { FiSun, FiCloud, FiCloudRain, FiWind, FiDroplet } from 'react-icons/fi'

const conditionIcon = {
  Sunny: FiSun,
  'Partly Cloudy': FiCloud,
  Cloudy: FiCloud,
  'Light Rain': FiCloudRain,
}

export default function WeatherCard({ weather, compact = false }) {
  const Icon = conditionIcon[weather.condition] || FiSun
  if (compact) {
    return (
      <div className="flex items-center gap-3 bg-ocean-50 rounded-2xl px-4 py-3 min-w-[128px]">
        <Icon className="text-ocean-600 text-xl shrink-0" />
        <div>
          <p className="text-sm font-semibold text-ocean-950">{weather.temp}°C</p>
          <p className="text-[11px] text-ink-500">{weather.condition}</p>
        </div>
      </div>
    )
  }
  return (
    <div className="rounded-2xl bg-ocean-gradient text-white p-5 flex flex-col gap-4 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ocean-100/90">{weather.day} · Forecast</p>
        <span className="text-[10px] uppercase tracking-wider bg-white/15 px-2 py-1 rounded-full">Live</span>
      </div>
      <div className="flex items-center gap-4">
        <Icon className="text-5xl" />
        <div>
          <p className="text-4xl font-display font-semibold">{weather.temp}°C</p>
          <p className="text-ocean-100/90 text-sm">{weather.condition}</p>
        </div>
      </div>
      <div className="flex items-center justify-between text-sm text-ocean-100/90 border-t border-white/15 pt-4">
        <span className="flex items-center gap-1.5"><FiDroplet /> {weather.rain} rain</span>
        <span className="flex items-center gap-1.5"><FiWind /> {weather.wind}</span>
      </div>
    </div>
  )
}
