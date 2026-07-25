import { FiStar, FiMapPin } from 'react-icons/fi'

export default function HotelCard({ hotel }) {
  return (
    <div className="flex gap-4 bg-white rounded-2xl border border-ocean-100 p-3 hover:shadow-card transition-shadow duration-300">
      <img src={hotel.image} alt={hotel.name} className="w-24 h-24 rounded-xl object-cover shrink-0" />
      <div className="flex flex-col justify-center gap-1.5">
        <h4 className="font-semibold text-ocean-950 text-sm leading-snug">{hotel.name}</h4>
        <p className="flex items-center gap-1 text-xs text-ink-500"><FiMapPin className="text-ocean-500" /> {hotel.area}</p>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1 text-amber-500 font-medium"><FiStar /> {hotel.rating}</span>
          <span className="text-ocean-800 font-semibold">₹{hotel.pricePerNight.toLocaleString('en-IN')}<span className="text-ink-500 font-normal">/night</span></span>
        </div>
      </div>
    </div>
  )
}
