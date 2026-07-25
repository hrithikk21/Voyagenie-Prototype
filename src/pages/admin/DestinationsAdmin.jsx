import { useState } from 'react'
import { FiPlus, FiTrash2, FiStar } from 'react-icons/fi'
import { destinations as initialDestinations } from '../../data/dummyData.js'

export default function DestinationsAdmin() {
  const [list, setList] = useState(initialDestinations)

  const remove = (id) => setList((l) => l.filter((d) => d.id !== id))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950">Destinations</h1>
          <p className="text-ink-500 mt-1">Manage destinations featured across the homepage.</p>
        </div>
        <button className="btn-primary !px-5 !py-3 text-sm"><FiPlus /> Add Destination</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((d) => (
          <div key={d.id} className="card-surface overflow-hidden group">
            <div className="relative h-40">
              <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
              <button
                onClick={() => remove(d.id)}
                className="absolute top-3 right-3 grid place-items-center w-8 h-8 rounded-full bg-white/90 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-ocean-950">{d.name}</h4>
              <p className="text-xs text-ink-500 mt-1">{d.tagline}</p>
              <div className="flex items-center justify-between mt-3 text-sm">
                <span className="text-ocean-700 font-semibold">₹{d.from.toLocaleString('en-IN')}</span>
                <span className="flex items-center gap-1 text-amber-500"><FiStar size={13} /> {d.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
