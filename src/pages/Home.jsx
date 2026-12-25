import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'

const services = [
  { number: '01', title: 'Supported Independent Living', description: 'Day-to-day support in shared or individual living arrangements, building independence at home.', accentClass: 'text-brand-blue' },
  { number: '02', title: 'Community Participation', description: 'Support to connect with others and take part in social, recreational and community activities.', accentClass: 'text-brand-orange' },
  { number: '03', title: 'Personal Care & Daily Tasks', description: 'Respectful, dignified assistance with hygiene, dressing, meals and everyday tasks.', accentClass: 'text-brand-green' },
  { number: '04', title: 'Nursing & Clinical Care', description: 'Qualified clinical support including medication management and wound care.', accentClass: 'text-brand-pink' },
]

const values = [
  { title: 'Empathy', desc: 'We listen first, and tailor support around each person\u2019s goals.' },
  { title: 'Care', desc: 'Every interaction delivered with genuine warmth and respect.' },
  { title: 'Trust', desc: 'Long-term relationships built on reliability and transparency.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
            Registered NDIS Provider
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight text-ink max-w-4xl">
            Disability support built on empathy, care &amp; trust.
          </h1>
          <p className="mt-8 text-lg text-zinc-500 max-w-xl border-l-2 border-ink pl-5">
            Care Plan Support Services helps NDIS participants live more independent,
            connected lives through person-centred support.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="bg-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-700"
            >
              Make a Referral
            </Link>
            <Link
              to="/services"
              className="border border-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-ink transition hover:bg-ink hover:text-white"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className={`py-10 px-2 ${i > 0 ? 'sm:border-l border-zinc-200' : ''}`}>
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-ink mb-2">{v.title}</h3>
              <p className="text-sm text-zinc-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 md:grid-cols-12 gap-8">
        <p className="md:col-span-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">About Us</p>
        <div className="md:col-span-9">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink mb-6 max-w-2xl">
            Person-centred support, every step of the way.
          </h2>
          <p className="text-zinc-500 leading-relaxed mb-6 max-w-2xl">
            We're a registered NDIS provider dedicated to supporting people with disability to
            achieve their goals, build independence and stay connected to their community.
          </p>
          <Link to="/about" className="text-sm font-bold uppercase tracking-[0.1em] text-ink border-b-2 border-ink pb-1">
            Learn more &rarr;
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white border-t border-zinc-200 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-4">
            <p className="md:col-span-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">What We Offer</p>
            <h2 className="md:col-span-9 text-3xl md:text-4xl font-extrabold text-ink">Our Support Services</h2>
          </div>
          <div>
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/services"
              className="inline-block bg-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-700"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <h2 className="md:col-span-8 text-3xl md:text-4xl font-extrabold">
            Ready to start your NDIS journey with us?
          </h2>
          <div className="md:col-span-4 md:text-right">
            <Link
              to="/contact"
              className="inline-block bg-brand-orange px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:brightness-95"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
