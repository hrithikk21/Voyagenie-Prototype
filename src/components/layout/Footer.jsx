import { Link } from 'react-router-dom'
import { FiCompass, FiInstagram, FiTwitter, FiFacebook, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-ocean-950 text-ocean-100/80 mt-24">
      <div className="container-px max-w-7xl mx-auto py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-white mb-4">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white/10">
              <FiCompass size={18} />
            </span>
            Voyagenie
          </Link>
          <p className="text-sm leading-relaxed max-w-xs">AI-crafted itineraries, live weather and smart budgeting — trip planning that feels like magic.</p>
          <div className="flex items-center gap-3 mt-6">
            {[FiInstagram, FiTwitter, FiFacebook].map((Icon, i) => (
              <a key={i} href="#" className="grid place-items-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/packages" className="hover:text-white transition-colors">Packages</Link></li>
            <li><Link to="/planner" className="hover:text-white transition-colors">AI Trip Planner</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Destinations</h4>
          <ul className="space-y-3 text-sm">
            <li>Bali, Indonesia</li>
            <li>Santorini, Greece</li>
            <li>Kyoto, Japan</li>
            <li>Maldives</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Get in touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><FiMapPin /> Bandra Kurla Complex, Mumbai</li>
            <li className="flex items-center gap-2"><FiPhone /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><FiMail /> hello@voyagenie.app</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px max-w-7xl mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ocean-100/60">
          <p>© {new Date().getFullYear()} Voyagenie. All rights reserved. Prototype for demonstration purposes.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
