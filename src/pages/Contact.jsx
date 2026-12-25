import { useState } from 'react'
import PageHero from '../components/PageHero'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        title="Get in touch"
        subtitle="We'd love to hear from you. Reach out to discuss your NDIS support needs."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-0">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange mb-6">Contact Details</h2>
          <ul>
            <li className="border-t border-zinc-200 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400 mb-1">Address</p>
              <p className="text-ink">[Street Address], [Suburb], [State] [Postcode]</p>
            </li>
            <li className="border-t border-zinc-200 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400 mb-1">Phone</p>
              <p className="text-ink">[Phone Number]</p>
            </li>
            <li className="border-t border-zinc-200 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400 mb-1">Email</p>
              <p className="text-ink">[Email Address]</p>
            </li>
            <li className="border-t border-zinc-200 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400 mb-1">Hours</p>
              <p className="text-ink">Monday &ndash; Friday: [Hours]<br />24/7 on-call support available</p>
            </li>
            <li className="border-t border-b border-zinc-200 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400 mb-1">NDIS Registration</p>
              <p className="text-ink">Registration No. [XXXXXXXXX]</p>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-8">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange mb-2">Send an Enquiry</h2>
          <p className="text-sm text-zinc-500 mb-8">
            Fill out the form below and our team will get back to you shortly.
          </p>

          {submitted ? (
            <div className="border border-brand-green p-6 text-center">
              <p className="text-brand-green font-bold text-lg mb-1">Thank you!</p>
              <p className="text-sm text-zinc-600">Your enquiry has been received. We'll be in touch soon.</p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 mb-2" htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full border-b border-zinc-300 bg-transparent py-2.5 text-sm focus:border-ink focus:outline-none"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 mb-2" htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    className="w-full border-b border-zinc-300 bg-transparent py-2.5 text-sm focus:border-ink focus:outline-none"
                    placeholder="04XX XXX XXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 mb-2" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full border-b border-zinc-300 bg-transparent py-2.5 text-sm focus:border-ink focus:outline-none"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 mb-2" htmlFor="role">I am a...</label>
                <select
                  id="role"
                  className="w-full border-b border-zinc-300 bg-transparent py-2.5 text-sm focus:border-ink focus:outline-none"
                >
                  <option>NDIS Participant</option>
                  <option>Family Member / Carer</option>
                  <option>Support Coordinator</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] text-zinc-500 mb-2" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  className="w-full border-b border-zinc-300 bg-transparent py-2.5 text-sm focus:border-ink focus:outline-none"
                  placeholder="Tell us a little about the support you're looking for..."
                />
              </div>

              <button
                type="submit"
                className="bg-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-700"
              >
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
