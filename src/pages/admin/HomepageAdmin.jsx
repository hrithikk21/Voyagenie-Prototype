import { useState } from 'react'
import { FiUploadCloud, FiSave } from 'react-icons/fi'

export default function HomepageAdmin() {
  const [heading, setHeading] = useState('Plan Your Perfect Trip with AI')
  const [subheading, setSubheading] = useState('Tell us where, when and how — Voyagenie builds a complete day-by-day itinerary with weather, maps and budgets, in under a minute.')
  const [cta, setCta] = useState('Generate Itinerary')
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950">Homepage banner</h1>
        <p className="text-ink-500 mt-1">Edit the hero content shown to every visitor.</p>
      </div>

      <form onSubmit={handleSave} className="card-surface p-6 sm:p-8 flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-ocean-800">Hero heading</span>
          <input value={heading} onChange={(e) => setHeading(e.target.value)} className="bg-cloud-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950" />
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-ocean-800">Hero subheading</span>
          <textarea rows={3} value={subheading} onChange={(e) => setSubheading(e.target.value)} className="bg-cloud-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950 resize-none" />
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-ocean-800">CTA button text</span>
          <input value={cta} onChange={(e) => setCta(e.target.value)} className="bg-cloud-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950" />
        </label>

        <div className="border-2 border-dashed border-ocean-200 rounded-2xl py-8 flex flex-col items-center gap-2 text-ocean-600">
          <FiUploadCloud size={22} />
          <p className="text-sm">Replace hero background image</p>
        </div>

        <div className="rounded-2xl bg-ocean-950 p-6 text-center">
          <p className="text-ocean-300 text-xs uppercase tracking-wide mb-2">Live preview</p>
          <h2 className="font-display text-white text-xl font-semibold">{heading}</h2>
          <p className="text-ocean-100/70 text-sm mt-2 max-w-md mx-auto">{subheading}</p>
          <span className="inline-block mt-4 btn-primary !px-5 !py-2.5 text-sm">{cta}</span>
        </div>

        <button type="submit" className="btn-primary self-start">
          <FiSave /> {saved ? 'Saved!' : 'Save changes'}
        </button>
      </form>
    </div>
  )
}
