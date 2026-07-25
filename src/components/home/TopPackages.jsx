import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { packages } from '../../data/dummyData.js'
import PackageCard from '../shared/PackageCard.jsx'
import SectionHeading from '../shared/SectionHeading.jsx'

export default function TopPackages() {
  return (
    <section className="py-24 bg-cloud-100/60">
      <div className="container-px max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <SectionHeading
            align="left"
            eyebrow="Curated for you"
            title="Top packages this season"
            desc="Complete trips — flights excluded — priced, rated and ready to customise with AI."
          />
          <Link to="/packages" className="btn-secondary shrink-0">
            View all packages <FiArrowRight />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {packages.slice(0, 3).map((p, i) => (
            <PackageCard key={p.id} pkg={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
