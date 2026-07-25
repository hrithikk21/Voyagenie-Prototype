import { Link } from 'react-router-dom'
import { FiCompass, FiArrowLeft } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] grid place-items-center bg-sky-gradient">
      <div className="text-center container-px">
        <span className="grid place-items-center w-16 h-16 rounded-full bg-ocean-gradient text-white text-2xl mx-auto mb-6 animate-floaty">
          <FiCompass />
        </span>
        <h1 className="font-display text-4xl font-semibold text-ocean-950 mb-3">Off the map</h1>
        <p className="text-ink-500 mb-8">We couldn&rsquo;t find the page you were looking for.</p>
        <Link to="/" className="btn-primary"><FiArrowLeft /> Back to home</Link>
      </div>
    </div>
  )
}
