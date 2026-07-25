import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import PageTransition from './components/layout/PageTransition.jsx'

import Landing from './pages/Landing.jsx'
import Packages from './pages/Packages.jsx'
import PackageDetails from './pages/PackageDetails.jsx'
import TripPlanner from './pages/TripPlanner.jsx'
import Itinerary from './pages/Itinerary.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

import AdminLayout from './pages/admin/AdminLayout.jsx'
import Dashboard from './pages/admin/Dashboard.jsx'
import PackagesAdmin from './pages/admin/PackagesAdmin.jsx'
import DestinationsAdmin from './pages/admin/DestinationsAdmin.jsx'
import GalleryAdmin from './pages/admin/GalleryAdmin.jsx'
import TestimonialsAdmin from './pages/admin/TestimonialsAdmin.jsx'
import HomepageAdmin from './pages/admin/HomepageAdmin.jsx'
import EnquiriesAdmin from './pages/admin/EnquiriesAdmin.jsx'

function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<SiteLayout><Landing /></SiteLayout>} />
          <Route path="/packages" element={<SiteLayout><Packages /></SiteLayout>} />
          <Route path="/packages/:id" element={<SiteLayout><PackageDetails /></SiteLayout>} />
          <Route path="/planner" element={<SiteLayout><TripPlanner /></SiteLayout>} />
          <Route path="/itinerary" element={<SiteLayout><Itinerary /></SiteLayout>} />
          <Route path="/about" element={<SiteLayout><About /></SiteLayout>} />
          <Route path="/contact" element={<SiteLayout><Contact /></SiteLayout>} />

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="packages" element={<PackagesAdmin />} />
            <Route path="destinations" element={<DestinationsAdmin />} />
            <Route path="gallery" element={<GalleryAdmin />} />
            <Route path="testimonials" element={<TestimonialsAdmin />} />
            <Route path="homepage" element={<HomepageAdmin />} />
            <Route path="enquiries" element={<EnquiriesAdmin />} />
          </Route>

          <Route path="*" element={<SiteLayout><NotFound /></SiteLayout>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
