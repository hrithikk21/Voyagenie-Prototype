import { NavLink, Link } from 'react-router-dom'
import {
  FiGrid, FiPackage, FiMap, FiImage, FiMessageSquare, FiHome, FiInbox, FiCompass, FiExternalLink,
} from 'react-icons/fi'

const links = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid, end: true },
  { to: '/admin/packages', label: 'Packages', icon: FiPackage },
  { to: '/admin/destinations', label: 'Destinations', icon: FiMap },
  { to: '/admin/gallery', label: 'Gallery', icon: FiImage },
  { to: '/admin/testimonials', label: 'Testimonials', icon: FiMessageSquare },
  { to: '/admin/homepage', label: 'Homepage', icon: FiHome },
  { to: '/admin/enquiries', label: 'Enquiries', icon: FiInbox },
]

export default function AdminSidebar() {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-ocean-950 min-h-screen sticky top-0 py-8 px-5">
      <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold text-white mb-10 px-2">
        <span className="grid place-items-center w-9 h-9 rounded-full bg-white/10"><FiCompass size={16} /></span>
        Voyagenie
      </Link>

      <nav className="flex flex-col gap-1 flex-1">
        {links.map((l) => {
          const Icon = l.icon
          return (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'bg-white/10 text-white' : 'text-ocean-100/60 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon size={16} /> {l.label}
            </NavLink>
          )
        })}
      </nav>

      <Link to="/" target="_self" className="flex items-center gap-2 text-xs text-ocean-100/50 hover:text-ocean-100 px-4 py-3">
        <FiExternalLink size={13} /> View live site
      </Link>
    </aside>
  )
}
