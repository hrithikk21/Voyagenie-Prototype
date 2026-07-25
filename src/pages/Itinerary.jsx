import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiDownload, FiMapPin, FiCalendar, FiUsers, FiTag, FiCoffee, FiCompass } from 'react-icons/fi'
import { sampleItinerary } from '../data/dummyData.js'
import ItineraryDay from '../components/itinerary/ItineraryDay.jsx'
import WeatherCard from '../components/shared/WeatherCard.jsx'
import HotelCard from '../components/itinerary/HotelCard.jsx'
import MapPlaceholder from '../components/shared/MapPlaceholder.jsx'
import BudgetBreakdown from '../components/itinerary/BudgetBreakdown.jsx'

export default function Itinerary() {
  const location = useLocation()
  const form = location.state
  const data = sampleItinerary // dummy AI response — always shown so the page looks real regardless of form input

  const destinationLabel = form?.destination || data.destination
  const travellerLabel = form
    ? `${form.adults || 2} Adult${(form.adults || 2) > 1 ? 's' : ''}${form.children ? `, ${form.children} Child${form.children > 1 ? 'ren' : ''}` : ''}`
    : data.travellers

  const handleDownload = () => window.print()

  return (
    <div className="bg-sky-gradient">
      <section className="container-px max-w-6xl mx-auto pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <span className="eyebrow mb-4">Your AI-generated itinerary</span>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ocean-950 mt-4 mb-3">{destinationLabel}</h1>
            <div className="flex flex-wrap items-center gap-5 text-sm text-ink-500">
              <span className="flex items-center gap-1.5"><FiCalendar className="text-ocean-500" /> {data.dateRange}</span>
              <span className="flex items-center gap-1.5"><FiUsers className="text-ocean-500" /> {travellerLabel}</span>
              <span className="flex items-center gap-1.5"><FiTag className="text-ocean-500" /> {data.style} style · {data.budgetLevel}</span>
            </div>
          </div>
          <button onClick={handleDownload} className="btn-primary shrink-0">
            <FiDownload /> Download PDF
          </button>
        </motion.div>
      </section>

      <section className="container-px max-w-6xl mx-auto grid lg:grid-cols-3 gap-10 pb-24">
        <div className="lg:col-span-2 flex flex-col">
          <h2 className="font-display text-2xl font-semibold text-ocean-950 mb-8">Day-by-day plan</h2>
          {data.days.map((d, i) => (
            <ItineraryDay key={d.day} day={d} index={i} />
          ))}
        </div>

        <aside className="flex flex-col gap-8">
          <div>
            <h3 className="font-display text-lg font-semibold text-ocean-950 mb-4">Weather outlook</h3>
            <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-2">
              {data.weather.map((w) => (
                <div key={w.day} className="shrink-0 w-40">
                  <WeatherCard weather={w} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-ocean-950 mb-4 flex items-center gap-2">
              <FiMapPin className="text-ocean-500" /> Route overview
            </h3>
            <MapPlaceholder label={destinationLabel} />
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-ocean-950 mb-4">Recommended hotels</h3>
            <div className="flex flex-col gap-3">
              {data.hotels.map((h) => <HotelCard key={h.name} hotel={h} />)}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-ocean-950 mb-4 flex items-center gap-2">
              <FiCoffee className="text-ocean-500" /> Restaurants to try
            </h3>
            <div className="flex flex-col gap-2.5">
              {data.restaurants.map((r) => (
                <div key={r.name} className="flex items-center justify-between bg-white rounded-2xl border border-ocean-100 px-4 py-3 text-sm">
                  <div>
                    <p className="font-medium text-ocean-950">{r.name}</p>
                    <p className="text-xs text-ink-500">{r.cuisine}</p>
                  </div>
                  <span className="text-ocean-700 font-semibold text-xs">{r.priceLevel}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-ocean-950 mb-4 flex items-center gap-2">
              <FiCompass className="text-ocean-500" /> Places to visit
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.placesToVisit.map((p) => (
                <span key={p} className="text-sm bg-ocean-50 text-ocean-700 px-3 py-1.5 rounded-full">{p}</span>
              ))}
            </div>
          </div>

          <BudgetBreakdown budget={data.estimatedBudget} />

          <button onClick={handleDownload} className="btn-primary w-full">
            <FiDownload /> Download Full Itinerary (PDF)
          </button>
        </aside>
      </section>
    </div>
  )
}
