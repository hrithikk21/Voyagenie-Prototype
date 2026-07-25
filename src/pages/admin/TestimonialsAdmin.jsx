import { useState } from 'react'
import { FiPlus, FiTrash2, FiStar } from 'react-icons/fi'
import { testimonials as initialTestimonials } from '../../data/dummyData.js'

export default function TestimonialsAdmin() {
  const [list, setList] = useState(initialTestimonials)

  const remove = (name) => setList((l) => l.filter((t) => t.name !== name))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950">Testimonials</h1>
          <p className="text-ink-500 mt-1">Approve and manage traveller reviews shown on the homepage.</p>
        </div>
        <button className="btn-primary !px-5 !py-3 text-sm"><FiPlus /> Add Testimonial</button>
      </div>

      <div className="card-surface divide-y divide-ocean-50">
        {list.map((t) => (
          <div key={t.name} className="flex items-start gap-4 p-5">
            <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-ocean-950 text-sm">{t.name}</p>
                <span className="text-xs text-ink-500">· {t.location}</span>
              </div>
              <div className="flex items-center gap-1 text-amber-400 my-1">
                {Array.from({ length: 5 }).map((_, i) => <FiStar key={i} size={12} className={i < t.rating ? '' : 'opacity-30'} />)}
              </div>
              <p className="text-sm text-ink-700 leading-relaxed">{t.quote}</p>
            </div>
            <button onClick={() => remove(t.name)} className="grid place-items-center w-9 h-9 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 shrink-0">
              <FiTrash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
