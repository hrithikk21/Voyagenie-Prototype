import { destinations } from '../../data/dummyData.js'
import DestinationCard from '../shared/DestinationCard.jsx'
import SectionHeading from '../shared/SectionHeading.jsx'

export default function PopularDestinations() {
  return (
    <section className="py-24 container-px max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
        <SectionHeading
          align="left"
          eyebrow="Where to next"
          title="Popular destinations"
          desc="Hand-picked places our travellers keep coming back to — each one ready for its own AI itinerary."
        />
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin snap-x snap-mandatory">
        {destinations.map((d, i) => (
          <div key={d.id} className="snap-start">
            <DestinationCard destination={d} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
