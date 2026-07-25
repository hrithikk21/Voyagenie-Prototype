import { useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUploadCloud } from 'react-icons/fi'
import { packages as initialPackages } from '../../data/dummyData.js'

export default function PackagesAdmin() {
  const [list, setList] = useState(initialPackages)
  const [modal, setModal] = useState(null) // { mode: 'add' | 'edit', pkg }

  const remove = (id) => setList((l) => l.filter((p) => p.id !== id))

  const save = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const title = form.get('title')
    const destination = form.get('destination')
    const price = Number(form.get('price')) || 0
    const duration = form.get('duration')

    if (modal.mode === 'add') {
      setList((l) => [
        { id: `pkg-${Date.now()}`, title, destination, price, originalPrice: price, duration, rating: 4.5, reviews: 0, tags: ['New'], summary: 'Newly added package.', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80', gallery: [], inclusions: [] },
        ...l,
      ])
    } else {
      setList((l) => l.map((p) => (p.id === modal.pkg.id ? { ...p, title, destination, price, duration } : p)))
    }
    setModal(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950">Packages</h1>
          <p className="text-ink-500 mt-1">Manage every trip package shown on the site.</p>
        </div>
        <button onClick={() => setModal({ mode: 'add' })} className="btn-primary !px-5 !py-3 text-sm">
          <FiPlus /> Add Package
        </button>
      </div>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink-500 uppercase tracking-wide bg-cloud-100">
              <th className="py-4 px-6 font-medium">Package</th>
              <th className="py-4 px-6 font-medium">Destination</th>
              <th className="py-4 px-6 font-medium">Duration</th>
              <th className="py-4 px-6 font-medium">Price</th>
              <th className="py-4 px-6 font-medium">Rating</th>
              <th className="py-4 px-6 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id} className="border-t border-ocean-50">
                <td className="py-3.5 px-6 flex items-center gap-3">
                  <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                  <span className="font-medium text-ocean-950">{p.title}</span>
                </td>
                <td className="py-3.5 px-6 text-ink-700">{p.destination}</td>
                <td className="py-3.5 px-6 text-ink-700">{p.duration}</td>
                <td className="py-3.5 px-6 text-ink-700">₹{p.price.toLocaleString('en-IN')}</td>
                <td className="py-3.5 px-6 text-ink-700">★ {p.rating}</td>
                <td className="py-3.5 px-6">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => setModal({ mode: 'edit', pkg: p })} className="grid place-items-center w-9 h-9 rounded-lg bg-ocean-50 text-ocean-700 hover:bg-ocean-100">
                      <FiEdit2 size={14} />
                    </button>
                    <button onClick={() => remove(p.id)} className="grid place-items-center w-9 h-9 rounded-lg bg-red-50 text-red-500 hover:bg-red-100">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 bg-ocean-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl3 w-full max-w-lg p-7 relative">
            <button onClick={() => setModal(null)} className="absolute top-5 right-5 text-ink-500 hover:text-ocean-950"><FiX /></button>
            <h3 className="font-display text-xl font-semibold text-ocean-950 mb-6">{modal.mode === 'add' ? 'Add package' : 'Edit package'}</h3>
            <form onSubmit={save} className="flex flex-col gap-4">
              <Input name="title" label="Package title" defaultValue={modal.pkg?.title} required />
              <Input name="destination" label="Destination" defaultValue={modal.pkg?.destination} required />
              <div className="grid grid-cols-2 gap-4">
                <Input name="duration" label="Duration" defaultValue={modal.pkg?.duration} placeholder="6 Days / 5 Nights" />
                <Input name="price" label="Price (₹)" type="number" defaultValue={modal.pkg?.price} />
              </div>
              <div className="border-2 border-dashed border-ocean-200 rounded-2xl py-8 flex flex-col items-center gap-2 text-ocean-600">
                <FiUploadCloud size={22} />
                <p className="text-sm">Upload image (dummy — not stored)</p>
              </div>
              <button type="submit" className="btn-primary w-full justify-center mt-2">{modal.mode === 'add' ? 'Add package' : 'Save changes'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function Input({ label, ...props }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-semibold text-ocean-800">{label}</span>
      <input {...props} className="bg-cloud-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950" />
    </label>
  )
}
