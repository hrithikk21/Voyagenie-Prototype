import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiMapPin, FiCalendar, FiDollarSign, FiUsers, FiArrowRight, FiArrowLeft,
  FiCompass, FiHome, FiHeart, FiUser, FiSun, FiCoffee,
} from 'react-icons/fi'
import StepIndicator from '../components/planner/StepIndicator.jsx'
import GeneratingLoader from '../components/planner/GeneratingLoader.jsx'
import { travelStyles } from '../data/dummyData.js'

const steps = ['Destination', 'Dates & Budget', 'Travellers', 'Travel Style']

const styleIcons = {
  adventure: FiCompass,
  family: FiHome,
  luxury: FiHeart,
  solo: FiUser,
  nature: FiSun,
  food: FiCoffee,
}

export default function TripPlanner() {
  const location = useLocation()
  const navigate = useNavigate()
  const prefill = location.state || {}

  const [step, setStep] = useState(0)
  const [generating, setGenerating] = useState(false)
  const [form, setForm] = useState({
    destination: prefill.destination || '',
    startDate: '',
    endDate: '',
    budget: prefill.budget || '',
    adults: 2,
    children: 0,
    styles: [],
  })

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const toggleStyle = (id) =>
    setForm((f) => ({
      ...f,
      styles: f.styles.includes(id) ? f.styles.filter((s) => s !== id) : [...f.styles, id],
    }))

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1))
  const prev = () => setStep((s) => Math.max(s - 1, 0))

  const canProceed = () => {
    if (step === 0) return form.destination.trim().length > 0
    if (step === 1) return form.startDate && form.endDate && form.budget
    return true
  }

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      navigate('/itinerary', { state: form })
    }, 3200)
  }

  if (generating) {
    return (
      <div className="bg-sky-gradient min-h-[70vh]">
        <div className="container-px max-w-3xl mx-auto">
          <GeneratingLoader />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-sky-gradient min-h-[80vh] py-20">
      <div className="container-px max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span className="eyebrow mb-4">AI Trip Planner</span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ocean-950 mt-4">Let&rsquo;s design your trip</h1>
          <p className="text-ink-500 mt-3">Four quick steps and Voyagenie will generate a complete itinerary.</p>
        </div>

        <StepIndicator steps={steps} current={step} />

        <div className="card-surface p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <div className="flex flex-col gap-6">
                  <FormLabel icon={<FiMapPin />} label="Where do you want to go?" />
                  <input
                    autoFocus
                    value={form.destination}
                    onChange={(e) => update('destination', e.target.value)}
                    placeholder="e.g. Bali, Indonesia"
                    className="w-full text-lg font-medium bg-cloud-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950 placeholder:text-ink-500/50"
                  />
                  <div className="flex flex-wrap gap-2">
                    {['Bali, Indonesia', 'Santorini, Greece', 'Kyoto, Japan', 'Maldives'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => update('destination', d)}
                        className="text-xs font-medium bg-ocean-50 hover:bg-ocean-100 text-ocean-700 px-3 py-1.5 rounded-full transition-colors"
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-3">
                    <FormLabel icon={<FiCalendar />} label="Start date" />
                    <input type="date" value={form.startDate} onChange={(e) => update('startDate', e.target.value)} className="bg-cloud-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <FormLabel icon={<FiCalendar />} label="End date" />
                    <input type="date" value={form.endDate} onChange={(e) => update('endDate', e.target.value)} className="bg-cloud-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950" />
                  </div>
                  <div className="flex flex-col gap-3 sm:col-span-2">
                    <FormLabel icon={<FiDollarSign />} label="Total budget (₹)" />
                    <input
                      value={form.budget}
                      onChange={(e) => update('budget', e.target.value)}
                      placeholder="e.g. 70,000"
                      className="bg-cloud-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950 placeholder:text-ink-500/50"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-3">
                    <FormLabel icon={<FiUsers />} label="Adults" />
                    <Counter value={form.adults} onChange={(v) => update('adults', v)} min={1} />
                  </div>
                  <div className="flex flex-col gap-3">
                    <FormLabel icon={<FiUsers />} label="Children" />
                    <Counter value={form.children} onChange={(v) => update('children', v)} min={0} />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-6">
                  <FormLabel icon={<FiCompass />} label="What&rsquo;s your travel style? (choose any)" />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {travelStyles.map((s) => {
                      const Icon = styleIcons[s.icon]
                      const selected = form.styles.includes(s.id)
                      return (
                        <button
                          type="button"
                          key={s.id}
                          onClick={() => toggleStyle(s.id)}
                          className={`flex flex-col items-center gap-3 rounded-2xl px-4 py-6 border-2 transition-all duration-200 ${
                            selected ? 'border-ocean-500 bg-ocean-50 shadow-soft' : 'border-ocean-100 bg-white hover:border-ocean-300'
                          }`}
                        >
                          <span className={`grid place-items-center w-11 h-11 rounded-full text-xl ${selected ? 'bg-ocean-gradient text-white' : 'bg-cloud-100 text-ocean-700'}`}>
                            <Icon />
                          </span>
                          <span className="text-sm font-medium text-ocean-950">{s.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-10">
            <button
              onClick={prev}
              disabled={step === 0}
              className={`btn-ghost ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}
            >
              <FiArrowLeft /> Back
            </button>

            {step < steps.length - 1 ? (
              <button onClick={next} disabled={!canProceed()} className="btn-primary disabled:opacity-40 disabled:pointer-events-none">
                Continue <FiArrowRight />
              </button>
            ) : (
              <button onClick={handleGenerate} className="btn-primary">
                Generate Itinerary <FiArrowRight />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function FormLabel({ icon, label }) {
  return (
    <span className="flex items-center gap-2 text-sm font-semibold text-ocean-800">
      <span className="text-ocean-500">{icon}</span> {label}
    </span>
  )
}

function Counter({ value, onChange, min = 0 }) {
  return (
    <div className="flex items-center gap-4 bg-cloud-100 rounded-2xl px-5 py-3 w-fit">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="grid place-items-center w-9 h-9 rounded-full bg-white shadow-card text-ocean-700 font-semibold"
      >
        −
      </button>
      <span className="w-6 text-center font-semibold text-ocean-950">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="grid place-items-center w-9 h-9 rounded-full bg-white shadow-card text-ocean-700 font-semibold"
      >
        +
      </button>
    </div>
  )
}
