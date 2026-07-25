import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiCompass } from 'react-icons/fi'

const links = [
  { to: '/', label: 'Home' },
  { to: '/packages', label: 'Packages' },
  { to: '/planner', label: 'AI Planner' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/85 backdrop-blur-lg shadow-card' : 'bg-transparent'}`}>
      <nav className="container-px max-w-7xl mx-auto flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ocean-950">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-ocean-gradient text-white">
            <FiCompass size={18} />
          </span>
          Voyagenie
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-ocean-800 bg-ocean-50' : 'text-ink-700 hover:text-ocean-800 hover:bg-ocean-50/70'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/admin" className="btn-ghost text-sm">Admin</Link>
          <Link to="/planner" className="btn-primary text-sm !px-6 !py-2.5">Generate Itinerary</Link>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden grid place-items-center w-10 h-10 rounded-full text-ocean-800 bg-ocean-50"
          aria-label="Toggle menu"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white border-t border-ocean-100"
          >
            <div className="container-px py-5 flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium ${isActive ? 'text-ocean-800 bg-ocean-50' : 'text-ink-700'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to="/admin" className="px-4 py-3 rounded-xl text-sm font-medium text-ink-700">Admin</Link>
              <Link to="/planner" className="btn-primary text-sm mt-3 justify-center">Generate Itinerary</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
