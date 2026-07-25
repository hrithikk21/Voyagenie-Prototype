import { useMemo, useState } from 'react'
import { FiSearch, FiSliders } from 'react-icons/fi'
import { packages } from '../data/dummyData.js'
import PackageCard from '../components/shared/PackageCard.jsx'
import SectionHeading from '../components/shared/SectionHeading.jsx'

const filters = ['All', 'Beach', 'Culture', 'Luxury', 'Adventure', 'Honeymoon', 'Nature', 'Family']

export default function Packages() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return packages.filter((p) => {
      const matchesFilter = active === 'All' || p.tags.includes(active)
      const matchesQuery = (p.title + p.destination).toLowerCase().includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [active, query])

  return (
    <div className="bg-sky-gradient">
      <section className="container-px max-w-7xl mx-auto pt-20 pb-8">
        <SectionHeading
          align="left"
          eyebrow="All packages"
          title="Find your next complete trip"
          desc="Every package is fully customisable — use it as a starting point, then let the AI planner tailor it further."
        />

        <div className="flex flex-col lg:flex-row lg:items-center gap-4 mt-10">
          <div className="flex items-center gap-3 bg-white rounded-full border border-ocean-100 shadow-card px-5 py-3 w-full lg:max-w-sm">
            <FiSearch className="text-ocean-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destination or trip"
              className="w-full bg-transparent text-sm focus:outline-none text-ocean-950 placeholder:text-ink-500/60"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin flex-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`shrink-0 px-4 py-2.5 rounded-full text-sm font-medium border transition-colors duration-200 ${
                  active === f
                    ? 'bg-ocean-gradient text-white border-transparent'
                    : 'bg-white text-ink-700 border-ocean-100 hover:border-ocean-300'
                }`}
              >
                {f}
              </button>
            ))}
            <span className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-white border border-ocean-100 text-ocean-700">
              <FiSliders size={15} />
            </span>
          </div>
        </div>
      </section>

      <section className="container-px max-w-7xl mx-auto pb-24">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-ink-500">No packages match that search. Try a different destination or filter.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((p, i) => (
              <PackageCard key={p.id} pkg={p} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
