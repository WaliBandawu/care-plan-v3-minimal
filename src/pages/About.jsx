import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const pillars = [
  { title: 'Our Mission', desc: 'To empower people with disability to live independently, pursue their goals, and participate fully in their communities.' },
  { title: 'Our Vision', desc: 'A community where every person with disability has equal opportunity, dignity, and choice in how they live their life.' },
  { title: 'Our Promise', desc: 'Reliable, high-quality, person-centred support delivered with empathy, care and trust \u2014 every single time.' },
]

const whyUs = [
  'Registered NDIS provider with experienced, qualified support workers',
  'Flexible, person-centred support plans tailored to individual goals',
  'Culturally aware and inclusive service for all backgrounds and abilities',
  '24/7 support availability for participants who need it',
  'Transparent communication with participants, families and coordinators',
  'Ongoing staff training in disability support best practice',
]

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="Getting to know Care Plan Support Services"
        subtitle="A registered NDIS provider committed to empathy, care and trust in everything we do."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-12 gap-8">
        <p className="md:col-span-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">Who We Are</p>
        <p className="md:col-span-9 text-lg text-zinc-600 leading-relaxed max-w-3xl">
          Care Plan Support Services is a registered NDIS provider supporting participants
          across the community with a wide range of disability supports. We believe everyone
          deserves the opportunity to live with independence, dignity and connection &mdash; and our
          team works closely with participants, families and support coordinators to make that
          happen, one person-centred plan at a time.
        </p>
      </section>

      <section className="bg-white border-y border-zinc-200 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className={`py-6 px-2 md:px-8 ${i > 0 ? 'md:border-l border-zinc-200' : ''}`}>
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-brand-orange mb-3">{p.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange mb-4">Why Choose Us</p>
          <h2 className="text-3xl font-extrabold text-ink mb-8">Support you can rely on.</h2>
          <ul className="space-y-0">
            {whyUs.map((item) => (
              <li key={item} className="border-t border-zinc-200 py-4 text-zinc-600 first:border-t-0">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="bg-ink text-white p-10 md:mt-20">
          <p className="text-2xl font-bold leading-relaxed">
            "Empathy, care &amp; trust aren't just words on our logo &mdash; they're the standard
            we hold ourselves to with every participant, every day."
          </p>
          <footer className="mt-6 text-sm uppercase tracking-[0.15em] text-zinc-400">
            &mdash; The Care Plan Support Services Team
          </footer>
        </blockquote>
      </section>

      <section className="bg-ink text-white border-t border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <h2 className="md:col-span-8 text-3xl font-extrabold">Want to know more?</h2>
          <div className="md:col-span-4 md:text-right">
            <Link
              to="/contact"
              className="inline-block bg-brand-orange px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:brightness-95"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
