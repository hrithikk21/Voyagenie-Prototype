<<<<<<< HEAD
# Voyagenie — AI Travel Planner (Frontend Prototype)

A high-end, client-ready frontend prototype for an AI travel planning platform. No backend, no auth,
no real APIs — every screen uses realistic dummy data so the product feels complete end to end.

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom "ocean blue" design system)
- Framer Motion (scroll reveals, page transitions, the signature animated route-line)
- React Router v6
- React Icons (Feather set)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview
```

## Pages

| Route | Description |
|---|---|
| `/` | Landing page — hero, quick search, popular destinations, top packages, why-choose-us, how it works, testimonials, FAQ |
| `/packages` | Package grid with search + tag filters |
| `/packages/:id` | Package detail page with gallery, inclusions, map, related packages |
| `/planner` | Multi-step AI trip planner form (destination → dates & budget → travellers → travel style) with a generating animation |
| `/itinerary` | The generated itinerary — day-by-day timeline, weather cards, map, hotels, restaurants, budget breakdown, "Download PDF" |
| `/about` | Company story, mission, vision, services, stats, gallery |
| `/contact` | Contact form + map + company details |
| `/admin` | Admin dashboard shell — Dashboard, Packages, Destinations, Gallery, Testimonials, Homepage banner editor, Enquiries |

## Notes for the next build phase

- All content lives in `src/data/dummyData.js` — swap this for real API/CMS data without touching components.
- `MapPlaceholder` and the weather cards are visual placeholders — wire up the Google Maps JS API and
  OpenWeather API respectively when a backend is available.
- The "Download PDF" button and admin CRUD forms simulate the interaction (loading state / local state
  updates) but don't persist anything — hook up real endpoints when ready.
- Images are pulled live from Unsplash/Pravatar URLs for the prototype; replace with owned assets before
  production launch.'
- Fork or Clone the Repo / This is the prototypr for tours and travels Company
=======
# Voyagenie-Prototype
Responsive travel website prototype built with React and Tailwind CSS
>>>>>>> a956046f048a51ad00030946fc519fc793dec67e
