import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'

const accents = ['text-brand-blue', 'text-brand-orange', 'text-brand-green', 'text-brand-pink', 'text-brand-teal']

const services = [
  { title: 'Supported Independent Living (SIL)', description: 'Day-to-day support in shared or individual living arrangements, helping participants build skills and confidence to live as independently as possible.' },
  { title: 'Community Participation', description: 'Support to get out and about \u2014 social outings, recreational activities, classes and events that build connection and confidence.' },
  { title: 'Personal Care & Daily Living', description: 'Respectful, dignified help with personal hygiene, dressing, grooming, meal preparation and other everyday activities.' },
  { title: 'Nursing & Clinical Care', description: 'Qualified clinical support including medication management, wound care, continence care and complex health needs.' },
  { title: 'Transport Assistance', description: 'Safe, reliable transport to medical appointments, activities, work, study and community outings.' },
  { title: 'Household Tasks', description: 'Help with cleaning, laundry, gardening and general home maintenance to keep a safe, comfortable living space.' },
  { title: 'Support Coordination', description: 'Guidance navigating your NDIS plan, connecting with the right services, and getting the most out of your funding.' },
  { title: 'Respite & Short-Term Accommodation', description: 'Short-term stays that give participants a change of scenery and give families and carers a well-earned break.' },
  { title: 'Capacity Building & Skill Development', description: 'One-on-one support to build independence, life skills, and confidence in pursuit of personal goals.' },
].map((s, i) => ({ ...s, number: String(i + 1).padStart(2, '0'), accentClass: accents[i % accents.length] }))

const steps = [
  { num: '1', title: 'Get in Touch', desc: 'Contact us or ask your support coordinator to make a referral on your behalf.' },
  { num: '2', title: 'Free Consultation', desc: 'We\u2019ll chat about your goals, needs and NDIS plan to see how we can help.' },
  { num: '3', title: 'Tailored Support Plan', desc: 'We build a flexible plan around what matters most to you.' },
  { num: '4', title: 'Start Your Support', desc: 'Our team begins delivering support, with regular check-ins along the way.' },
]

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="NDIS Support Services"
        subtitle="Flexible, high-quality supports tailored to each participant's NDIS plan and personal goals."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </section>

      <section className="bg-white border-y border-zinc-200 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            <p className="md:col-span-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">How It Works</p>
            <h2 className="md:col-span-9 text-3xl font-extrabold text-ink">Getting started is easy.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.num} className={`px-2 lg:px-8 py-4 ${i > 0 ? 'lg:border-l border-zinc-200' : ''}`}>
                <div className="text-4xl font-extrabold text-ink mb-3">{s.num}</div>
                <h3 className="font-bold text-ink mb-2">{s.title}</h3>
                <p className="text-sm text-zinc-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <h2 className="md:col-span-8 text-3xl font-extrabold">
            Not sure which support is right for you?
          </h2>
          <div className="md:col-span-4 md:text-right">
            <Link
              to="/contact"
              className="inline-block bg-brand-orange px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:brightness-95"
            >
              Talk To Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
