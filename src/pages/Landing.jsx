import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import Hero from '../components/home/Hero.jsx'
import PopularDestinations from '../components/home/PopularDestinations.jsx'
import TopPackages from '../components/home/TopPackages.jsx'
import WhyChooseUs from '../components/home/WhyChooseUs.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import FAQ from '../components/home/FAQ.jsx'
import { motion } from 'framer-motion'

export default function Landing() {
  return (
    <>
      <Hero />
      <PopularDestinations />
      <TopPackages />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <FAQ />

      <section className="container-px max-w-7xl mx-auto py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-xl3 bg-ocean-gradient px-8 py-16 sm:px-16 sm:py-20 text-center flex flex-col items-center"
        >
          <div className="absolute inset-0 bg-radial-fade opacity-70" />
          <h2 className="relative font-display text-3xl sm:text-4xl font-semibold text-white max-w-2xl">
            Your next trip is one prompt away
          </h2>
          <p className="relative text-ocean-100/85 max-w-xl mt-4">
            Enter a destination and let Voyagenie build the itinerary, weather and budget while you picture yourself already there.
          </p>
          <Link to="/planner" className="relative btn-secondary !bg-white mt-8">
            Generate Itinerary <FiArrowRight />
          </Link>
        </motion.div>
      </section>
    </>
  )
}
