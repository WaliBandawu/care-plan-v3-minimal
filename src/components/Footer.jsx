import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo-web.png'

export default function Footer() {
  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <footer className="bg-ink text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 border-b border-zinc-800 pb-12">
          <div>
            <img src={logo} alt="Care Plan Support Services" className="h-10 w-auto mb-4 bg-white px-2 py-1" />
            <p className="text-sm leading-relaxed text-zinc-500">
              Registered NDIS provider delivering person-centred disability support
              built on empathy, care &amp; trust.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-brand-orange">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-orange">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-orange">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-brand-orange">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>Supported Independent Living</li>
              <li>Community Participation</li>
              <li>Personal Care &amp; Daily Tasks</li>
              <li>Nursing &amp; Clinical Care</li>
              <li>Transport Assistance</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li>[Street Address], [Suburb], [State] [Postcode]</li>
              <li>[Phone Number]</li>
              <li>[Email Address]</li>
              <li>NDIS Registration No. [XXXXXXXXX]</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600">
          <p>© {year} Care Plan Support Services. All rights reserved.</p>
          <p className="uppercase tracking-[0.15em]">Empathy &middot; Care &middot; Trust</p>
        </div>
      </div>
    </footer>
  )
}
