import { useState } from 'react'
import { FiUploadCloud, FiTrash2 } from 'react-icons/fi'
import { galleryImages } from '../../data/dummyData.js'

export default function GalleryAdmin() {
  const [images, setImages] = useState(galleryImages)

  const remove = (img) => setImages((list) => list.filter((i) => i !== img))

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ocean-950">Gallery</h1>
        <p className="text-ink-500 mt-1">Images shown across the About page and destination cards.</p>
      </div>

      <div className="border-2 border-dashed border-ocean-200 rounded-2xl py-10 flex flex-col items-center gap-3 text-ocean-600 bg-white">
        <FiUploadCloud size={26} />
        <p className="text-sm font-medium">Drag & drop images here, or click to upload</p>
        <p className="text-xs text-ink-500">(Dummy uploader — files are not stored in this prototype)</p>
        <button className="btn-secondary text-sm mt-2">Choose files</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img} className="relative group rounded-2xl overflow-hidden h-40">
            <img src={img} alt="" className="w-full h-full object-cover" />
            <button
              onClick={() => remove(img)}
              className="absolute top-2 right-2 grid place-items-center w-8 h-8 rounded-full bg-white/90 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <FiTrash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
