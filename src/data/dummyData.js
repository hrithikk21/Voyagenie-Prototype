// All data below is placeholder/dummy content for prototype purposes only.

export const destinations = [
  {
    id: 'bali',
    name: 'Bali, Indonesia',
    tagline: 'Rice terraces & temple sunsets',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
    from: 42000,
    rating: 4.9,
  },
  {
    id: 'santorini',
    name: 'Santorini, Greece',
    tagline: 'Whitewashed cliffs over the Aegean',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80',
    from: 98000,
    rating: 4.8,
  },
  {
    id: 'kyoto',
    name: 'Kyoto, Japan',
    tagline: 'Bamboo groves & lantern-lit streets',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
    from: 76000,
    rating: 4.9,
  },
  {
    id: 'swiss-alps',
    name: 'Interlaken, Switzerland',
    tagline: 'Alpine lakes & mountain rail',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1200&q=80',
    from: 132000,
    rating: 4.7,
  },
  {
    id: 'dubai',
    name: 'Dubai, UAE',
    tagline: 'Desert dunes & skyline luxury',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80',
    from: 58000,
    rating: 4.6,
  },
  {
    id: 'maldives',
    name: 'Maldives',
    tagline: 'Overwater villas & coral reefs',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
    from: 145000,
    rating: 5.0,
  },
]

export const packages = [
  {
    id: 'pkg-bali-bliss',
    title: 'Bali Bliss — Temples & Beaches',
    destination: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&q=80',
    ],
    duration: '6 Days / 5 Nights',
    price: 48999,
    originalPrice: 59999,
    rating: 4.9,
    reviews: 214,
    tags: ['Beach', 'Culture', 'Honeymoon'],
    summary: 'Ubud rice terraces, Uluwatu cliffs and Seminyak sunsets woven into one seamless trip.',
    inclusions: ['4-star boutique stays', 'Daily breakfast', 'Airport transfers', 'Private driver for 2 days', 'Ubud temple tour'],
  },
  {
    id: 'pkg-santorini-romance',
    title: 'Santorini Romance',
    destination: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&q=80',
      'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=1200&q=80',
    ],
    duration: '5 Days / 4 Nights',
    price: 112999,
    originalPrice: 129999,
    rating: 4.8,
    reviews: 156,
    tags: ['Luxury', 'Honeymoon', 'Islands'],
    summary: 'Caldera-view suites, wine tastings in Pyrgos and a private catamaran sunset cruise.',
    inclusions: ['Caldera-view suite', 'Daily breakfast', 'Catamaran cruise', 'Wine tasting tour', 'Airport transfers'],
  },
  {
    id: 'pkg-kyoto-heritage',
    title: 'Kyoto Heritage Trail',
    destination: 'Kyoto, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=1200&q=80',
      'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=1200&q=80',
    ],
    duration: '7 Days / 6 Nights',
    price: 89999,
    originalPrice: 104999,
    rating: 4.9,
    reviews: 189,
    tags: ['Culture', 'Nature', 'Food'],
    summary: 'Fushimi Inari at dawn, tea ceremonies in Gion and a day trip to Nara\'s deer park.',
    inclusions: ['Ryokan stay (2 nights)', 'JR rail pass', 'Tea ceremony experience', 'Daily breakfast', 'English-speaking guide'],
  },
  {
    id: 'pkg-swiss-scenic',
    title: 'Swiss Alps Scenic Rail',
    destination: 'Interlaken, Switzerland',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=1200&q=80',
      'https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1200&q=80',
    ],
    duration: '8 Days / 7 Nights',
    price: 168999,
    originalPrice: 189999,
    rating: 4.7,
    reviews: 98,
    tags: ['Adventure', 'Nature', 'Luxury'],
    summary: 'Jungfraujoch summit, Lake Brienz kayaking and the Glacier Express in panoramic cars.',
    inclusions: ['4-star alpine hotel', 'Glacier Express seats', 'Jungfraujoch pass', 'Daily breakfast', 'Airport transfers'],
  },
  {
    id: 'pkg-dubai-luxe',
    title: 'Dubai Skyline & Desert',
    destination: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1200&q=80',
      'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200&q=80',
    ],
    duration: '4 Days / 3 Nights',
    price: 62999,
    originalPrice: 74999,
    rating: 4.6,
    reviews: 302,
    tags: ['Luxury', 'Family', 'Adventure'],
    summary: 'Burj Khalifa at sunset, dune bashing at dusk and a night in a desert camp under the stars.',
    inclusions: ['5-star city hotel', 'Desert safari + BBQ dinner', 'Burj Khalifa entry', 'Daily breakfast', 'Airport transfers'],
  },
  {
    id: 'pkg-maldives-overwater',
    title: 'Maldives Overwater Escape',
    destination: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=1200&q=80',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80',
    ],
    duration: '5 Days / 4 Nights',
    price: 189999,
    originalPrice: 219999,
    rating: 5.0,
    reviews: 87,
    tags: ['Luxury', 'Honeymoon', 'Beach'],
    summary: 'A private overwater villa, sunset snorkelling with reef sharks and a floating breakfast.',
    inclusions: ['Overwater villa', 'All-inclusive dining', 'Seaplane transfer', 'Snorkelling excursion', 'Spa credit'],
  },
]

export const whyChooseUs = [
  { icon: 'ai', title: 'AI Powered Planning', desc: 'Personalised day-by-day itineraries generated in under a minute.' },
  { icon: 'weather', title: 'Live Weather', desc: 'Real-time forecasts built into every day of your trip.' },
  { icon: 'budget', title: 'Smart Budgeting', desc: 'Cost estimates that adapt to your travel style and party size.' },
  { icon: 'map', title: 'Interactive Maps', desc: 'Every stop pinned and routed so you never lose your way.' },
  { icon: 'support', title: 'Expert Support', desc: 'Human travel specialists on call if plans need a human touch.' },
]

export const howItWorks = [
  { step: '01', title: 'Enter your destination', desc: 'Tell Voyagenie where you want to go, when, and who\'s coming.' },
  { step: '02', title: 'AI generates your itinerary', desc: 'A full day-by-day plan appears — sights, food, and stays included.' },
  { step: '03', title: 'Check the weather', desc: 'Live forecasts are layered onto each day so you can pack smart.' },
  { step: '04', title: 'Download as PDF', desc: 'Take your finished itinerary offline, ready for the airport.' },
]

export const testimonials = [
  {
    name: 'Ananya Rao',
    location: 'Mumbai, India',
    avatar: 'https://i.pravatar.cc/100?img=47',
    quote: 'Voyagenie planned our entire Bali trip in minutes — down to the sunset viewpoints. It felt like having a personal travel agent.',
    rating: 5,
  },
  {
    name: 'Daniel Cho',
    location: 'Seoul, South Korea',
    avatar: 'https://i.pravatar.cc/100?img=12',
    quote: 'The budget breakdown was scarily accurate. We didn\'t go over budget once during our two weeks in Europe.',
    rating: 5,
  },
  {
    name: 'Priya Menon',
    location: 'Bengaluru, India',
    avatar: 'https://i.pravatar.cc/100?img=32',
    quote: 'I loved that it factored in weather for each day. We shifted our Nara day trip because of the forecast and it worked perfectly.',
    rating: 4,
  },
  {
    name: 'Marco Bellini',
    location: 'Milan, Italy',
    avatar: 'https://i.pravatar.cc/100?img=5',
    quote: 'The PDF itinerary looked more polished than anything our old travel agency ever sent us.',
    rating: 5,
  },
]

export const faqs = [
  {
    q: 'How does Voyagenie generate my itinerary?',
    a: 'Our AI planning engine combines your destination, dates, budget and travel style with curated local data to build a day-by-day plan, complete with sights, food and stays.',
  },
  {
    q: 'Is the weather forecast accurate?',
    a: 'Weather cards are powered by live forecast data and refresh as your travel dates approach, so early plans stay accurate closer to departure.',
  },
  {
    q: 'Can I customise the itinerary after it\'s generated?',
    a: 'Yes — every day, activity and stay is editable. Swap a stop, extend a city, or ask Voyagenie to regenerate any single day.',
  },
  {
    q: 'Do you offer support if something changes last-minute?',
    a: 'Every plan includes access to a human travel specialist who can step in for rebookings, cancellations or itinerary changes.',
  },
  {
    q: 'What does the estimated budget include?',
    a: 'Stays, local transport, activity entry fees and an average daily food cost, split clearly by category so you can adjust before booking.',
  },
]

export const travelStyles = [
  { id: 'adventure', label: 'Adventure', icon: 'adventure' },
  { id: 'family', label: 'Family', icon: 'family' },
  { id: 'luxury', label: 'Luxury', icon: 'luxury' },
  { id: 'solo', label: 'Solo', icon: 'solo' },
  { id: 'nature', label: 'Nature', icon: 'nature' },
  { id: 'food', label: 'Food', icon: 'food' },
]

// Dummy AI-generated itinerary — used by the Itinerary results page
export const sampleItinerary = {
  destination: 'Bali, Indonesia',
  dateRange: '12 – 17 March 2026',
  travellers: '2 Adults',
  style: 'Nature',
  budgetLevel: 'Mid-range',
  estimatedBudget: {
    total: 68400,
    currency: '₹',
    breakdown: [
      { label: 'Stays', amount: 28000 },
      { label: 'Food & Dining', amount: 14200 },
      { label: 'Local Transport', amount: 9800 },
      { label: 'Activities & Entry Fees', amount: 12400 },
      { label: 'Miscellaneous', amount: 4000 },
    ],
  },
  weather: [
    { day: 'Day 1', temp: 29, condition: 'Sunny', rain: '10%', wind: '11 km/h' },
    { day: 'Day 2', temp: 28, condition: 'Partly Cloudy', rain: '20%', wind: '13 km/h' },
    { day: 'Day 3', temp: 27, condition: 'Light Rain', rain: '55%', wind: '16 km/h' },
    { day: 'Day 4', temp: 29, condition: 'Sunny', rain: '5%', wind: '9 km/h' },
    { day: 'Day 5', temp: 28, condition: 'Cloudy', rain: '25%', wind: '12 km/h' },
  ],
  hotels: [
    {
      name: 'Ubud Jungle Retreat',
      area: 'Ubud',
      rating: 4.8,
      pricePerNight: 5200,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    },
    {
      name: 'Seminyak Beachfront Villas',
      area: 'Seminyak',
      rating: 4.7,
      pricePerNight: 6800,
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
    },
  ],
  restaurants: [
    { name: 'Sari Organik', cuisine: 'Organic • Local', priceLevel: '₹₹' },
    { name: 'Locavore', cuisine: 'Fine Dining • Indonesian', priceLevel: '₹₹₹₹' },
    { name: 'Warung Babi Guling Ibu Oka', cuisine: 'Traditional Balinese', priceLevel: '₹' },
  ],
  placesToVisit: [
    'Tegallalang Rice Terraces', 'Uluwatu Temple', 'Sekumpul Waterfall', 'Tanah Lot', 'Monkey Forest Sanctuary',
  ],
  days: [
    {
      day: 1,
      title: 'Arrival & Ubud First Impressions',
      morning: 'Arrive at Ngurah Rai Airport, private transfer to Ubud, check in and settle in.',
      afternoon: 'Stroll through Ubud Monkey Forest Sanctuary and browse the Ubud Art Market.',
      evening: 'Welcome dinner at Sari Organik surrounded by rice paddies.',
      checklist: ['Airport pickup', 'Ubud Monkey Forest', 'Ubud Art Market', 'Welcome dinner'],
    },
    {
      day: 2,
      title: 'Temples & Rice Terraces',
      morning: 'Sunrise visit to Tegallalang Rice Terraces before the crowds arrive.',
      afternoon: 'Explore Tirta Empul Temple and take part in a traditional purification ritual.',
      evening: 'Balinese cooking class followed by dinner at your homestay.',
      checklist: ['Tegallalang Rice Terraces', 'Tirta Empul Temple', 'Cooking class', 'Dinner'],
    },
    {
      day: 3,
      title: 'Waterfalls & Nature',
      morning: 'Trek to Sekumpul Waterfall, Bali\'s tallest and most dramatic falls.',
      afternoon: 'Relax at a jungle spa in Ubud with a traditional Balinese massage.',
      evening: 'Sunset drinks at a rooftop cafe overlooking the rice paddies.',
      checklist: ['Sekumpul Waterfall trek', 'Balinese spa', 'Sunset rooftop cafe'],
    },
    {
      day: 4,
      title: 'Move to Seminyak & Uluwatu',
      morning: 'Transfer to Seminyak, check in to beachfront villa.',
      afternoon: 'Visit Uluwatu Temple perched on dramatic sea cliffs.',
      evening: 'Kecak fire dance performance followed by seafood dinner at Jimbaran Bay.',
      checklist: ['Transfer to Seminyak', 'Uluwatu Temple', 'Kecak fire dance', 'Jimbaran seafood dinner'],
    },
    {
      day: 5,
      title: 'Beach Day & Departure',
      morning: 'Relaxed morning at Seminyak Beach, optional surfing lesson.',
      afternoon: 'Last-minute shopping at Seminyak boutiques and Beachwalk Mall.',
      evening: 'Private transfer to airport for departure flight.',
      checklist: ['Seminyak Beach', 'Surfing lesson (optional)', 'Shopping', 'Airport transfer'],
    },
  ],
}

// --- Admin dashboard dummy data ---
export const adminStats = [
  { label: 'Total Packages', value: 42, icon: 'package', delta: '+3 this month' },
  { label: 'Destinations', value: 18, icon: 'map', delta: '+1 this month' },
  { label: 'Customers', value: 3860, icon: 'users', delta: '+214 this month' },
  { label: 'Gallery Images', value: 126, icon: 'gallery', delta: '+12 this month' },
]

export const enquiries = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul.sharma@example.com', destination: 'Bali, Indonesia', date: '2026-07-20', status: 'New' },
  { id: 2, name: 'Emily Watson', email: 'emily.watson@example.com', destination: 'Santorini, Greece', date: '2026-07-19', status: 'Contacted' },
  { id: 3, name: 'Kenji Yamamoto', email: 'kenji.y@example.com', destination: 'Interlaken, Switzerland', date: '2026-07-18', status: 'New' },
  { id: 4, name: 'Sofia Martinez', email: 'sofia.m@example.com', destination: 'Maldives', date: '2026-07-17', status: 'Converted' },
  { id: 5, name: 'Arjun Nair', email: 'arjun.nair@example.com', destination: 'Dubai, UAE', date: '2026-07-15', status: 'Closed' },
]

export const galleryImages = [
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
  'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80',
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
  'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&q=80',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
  'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80',
  'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80',
  'https://images.unsplash.com/photo-1499678329028-101435549a4e?w=600&q=80',
]
