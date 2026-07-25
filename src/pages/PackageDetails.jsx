import { Link, useParams } from 'react-router-dom'
import { FiCheck, FiClock, FiMapPin, FiStar, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { packages } from '../data/dummyData.js'
import MapPlaceholder from '../components/shared/MapPlaceholder.jsx'
import PackageCard from '../components/shared/PackageCard.jsx'

export default function PackageDetails() {
  const { id } = useParams()
  const pkg = packages.find((p) => p.id === id) || packages[0]
  const related = packages.filter((p) => p.id !== pkg.id).slice(0, 3)

  return (
    <div className="bg-sky-gradient">
      <section className="container-px max-w-7xl mx-auto pt-10 pb-6">
        <Link to="/packages" className="inline-flex items-center gap-2 text-sm text-ocean-700 font-medium hover:text-ocean-900">
          <FiArrowLeft /> Back to all packages
        </Link>
      </section>

      <section className="container-px max-w-7xl mx-auto grid lg:grid-cols-3 gap-4 mb-4">
        <img src={pkg.image} alt={pkg.destination} className="lg:col-span-2 h-[380px] w-full object-cover rounded-xl3" />
        <div className="grid grid-rows-2 gap-4">
          {pkg.gallery.map((g, i) => (
            <img key={i} src={g} alt="" className="h-full w-full object-cover rounded-xl3" />
          ))}
        </div>
      </section>

      <section className="container-px max-w-7xl mx-auto grid lg:grid-cols-3 gap-10 pb-24">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-1.5 text-ink-500 text-sm mb-3">
              <FiMapPin className="text-ocean-500" /> {pkg.destination}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ocean-950 mb-4">{pkg.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-ink-500">
              <span className="flex items-center gap-1.5"><FiClock className="text-ocean-500" /> {pkg.duration}</span>
              <span className="flex items-center gap-1.5"><FiStar className="text-amber-400" /> {pkg.rating} ({pkg.reviews} reviews)</span>
              <div className="flex gap-2">
                {pkg.tags.map((t) => <span key={t} className="text-xs font-medium bg-ocean-50 text-ocean-700 px-2.5 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          </div>

          <p className="text-ink-700 leading-relaxed">{pkg.summary} This itinerary is fully editable — use it as a base and ask the AI planner to swap stops, extend nights or shift the pace to match your travel style.</p>

          <div className="card-surface p-6">
            <h3 className="font-display font-semibold text-lg text-ocean-950 mb-4">What&rsquo;s included</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {pkg.inclusions.map((inc) => (
                <div key={inc} className="flex items-center gap-2.5 text-sm text-ink-700">
                  <span className="grid place-items-center w-6 h-6 rounded-full bg-ocean-50 text-ocean-700 shrink-0">
                    <FiCheck size={12} />
                  </span>
                  {inc}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg text-ocean-950 mb-4">Where you&rsquo;ll go</h3>
            <MapPlaceholder label={pkg.destination} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 h-fit card-surface p-6 flex flex-col gap-5">
          <div>
            <p className="text-xs text-ink-500 line-through">₹{pkg.originalPrice.toLocaleString('en-IN')}</p>
            <p className="font-display text-3xl font-semibold text-ocean-950">₹{pkg.price.toLocaleString('en-IN')}<span className="text-sm font-body text-ink-500 font-normal"> /person</span></p>
          </div>
          <Link to="/planner" className="btn-primary w-full">Book Now <FiArrowRight /></Link>
          <Link to="/planner" className="btn-secondary w-full">Customise with AI</Link>
          <div className="border-t border-ocean-100 pt-4 text-sm text-ink-500 space-y-2">
            <p>✓ Free cancellation up to 7 days before</p>
            <p>✓ Instant confirmation</p>
            <p>✓ 24/7 travel specialist support</p>
          </div>
        </aside>
      </section>

      <section className="container-px max-w-7xl mx-auto pb-24">
        <h3 className="font-display text-2xl font-semibold text-ocean-950 mb-8">You might also like</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {related.map((p, i) => <PackageCard key={p.id} pkg={p} index={i} />)}
        </div>
      </section>
    </div>
  )
}
