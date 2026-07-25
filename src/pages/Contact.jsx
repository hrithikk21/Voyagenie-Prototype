import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheckCircle } from 'react-icons/fi'
import MapPlaceholder from '../components/shared/MapPlaceholder.jsx'

const details = [
  { icon: FiMapPin, label: 'Office', value: 'Bandra Kurla Complex, Mumbai, India' },
  { icon: FiPhone, label: 'Phone', value: '+91 98765 43210' },
  { icon: FiMail, label: 'Email', value: 'hello@voyagenie.app' },
  { icon: FiClock, label: 'Hours', value: 'Mon – Sat, 9:00 AM – 7:00 PM IST' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', destination: '', message: '' })

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-sky-gradient">
      <section className="container-px max-w-7xl mx-auto pt-24 pb-14 text-center">
        <span className="eyebrow mb-4">Get in touch</span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ocean-950 mt-4">Let&rsquo;s plan something great</h1>
        <p className="text-ink-500 max-w-xl mx-auto mt-4">Have a question about a package or need a human touch on your itinerary? Reach out and our team will get back within a day.</p>
      </section>

      <section className="container-px max-w-6xl mx-auto pb-24 grid lg:grid-cols-5 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-3 card-surface p-6 sm:p-10"
        >
          {submitted ? (
            <div className="flex flex-col items-center text-center py-16">
              <span className="grid place-items-center w-16 h-16 rounded-full bg-ocean-50 text-ocean-600 text-3xl mb-5">
                <FiCheckCircle />
              </span>
              <h3 className="font-display text-2xl font-semibold text-ocean-950 mb-2">Message sent</h3>
              <p className="text-ink-500 max-w-sm">Thanks {form.name.split(' ')[0] || 'there'} — someone from our team will reply to {form.email || 'your email'} shortly.</p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary mt-8">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <FieldInput label="Full name" value={form.name} onChange={update('name')} placeholder="Jane Doe" required />
                <FieldInput label="Email address" type="email" value={form.email} onChange={update('email')} placeholder="jane@email.com" required />
              </div>
              <FieldInput label="Destination of interest" value={form.destination} onChange={update('destination')} placeholder="e.g. Bali, Indonesia" />
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-ocean-800">Message</label>
                <textarea
                  value={form.message}
                  onChange={update('message')}
                  required
                  rows={5}
                  placeholder="Tell us a bit about the trip you're picturing…"
                  className="bg-cloud-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950 placeholder:text-ink-500/50 resize-none"
                />
              </div>
              <button type="submit" className="btn-primary self-start">Send message <FiSend /></button>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 flex flex-col gap-6"
        >
          <div className="card-surface p-6 flex flex-col gap-5">
            {details.map((d) => {
              const Icon = d.icon
              return (
                <div key={d.label} className="flex items-start gap-3">
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-ocean-50 text-ocean-700 shrink-0"><Icon size={16} /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ocean-500">{d.label}</p>
                    <p className="text-sm text-ink-700 mt-0.5">{d.value}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <MapPlaceholder label="Voyagenie HQ, Mumbai" height="h-64" />
        </motion.div>
      </section>
    </div>
  )
}

function FieldInput({ label, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-ocean-800">{label}</label>
      <input
        {...props}
        className="bg-cloud-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-ocean-300 text-ocean-950 placeholder:text-ink-500/50"
      />
    </div>
  )
}
