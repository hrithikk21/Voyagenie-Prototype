import { FiMapPin, FiMaximize2 } from 'react-icons/fi'

export default function MapPlaceholder({ label = 'Map preview', pins = [], height = 'h-80' }) {
  return (
    <div className={`relative w-full ${height} rounded-2xl overflow-hidden border border-ocean-100 bg-cloud-100`}>
      {/* Faux map grid background — replace with Google Maps embed / JS API in production */}
      <svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none">
        <defs>
          <pattern id="mapGrid" width="34" height="34" patternUnits="userSpaceOnUse">
            <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#CFE7F6" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mapGrid)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-50/40 to-ocean-100/60" />

      {(pins.length ? pins : [{ x: '30%', y: '40%' }, { x: '55%', y: '65%' }, { x: '70%', y: '30%' }]).map((p, i) => (
        <span
          key={i}
          className="absolute -translate-x-1/2 -translate-y-full grid place-items-center w-8 h-8 rounded-full bg-ocean-700 text-white shadow-soft"
          style={{ left: p.x, top: p.y }}
        >
          <FiMapPin size={16} />
        </span>
      ))}

      <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-2 rounded-xl text-xs font-medium text-ink-700 shadow-card">
        <FiMapPin className="text-ocean-600" /> {label}
      </div>
      <button className="absolute bottom-4 right-4 grid place-items-center w-9 h-9 rounded-xl bg-white/90 backdrop-blur text-ocean-700 shadow-card hover:bg-white transition-colors">
        <FiMaximize2 size={15} />
      </button>
      <p className="absolute top-4 right-4 text-[10px] font-medium text-ocean-500/70 bg-white/70 px-2 py-1 rounded-full">Map placeholder</p>
    </div>
  )
}
