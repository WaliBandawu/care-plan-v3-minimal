import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo-web.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="Care Plan Support Services" className="h-10 w-auto" />
          </NavLink>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                    isActive ? 'text-ink' : 'text-zinc-400 hover:text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="border border-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-ink transition hover:bg-ink hover:text-white"
            >
              Make a Referral
            </NavLink>
          </nav>

          <button
            className="md:hidden inline-flex items-center justify-center p-2 text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 text-sm font-bold uppercase tracking-wide ${
                    isActive ? 'text-ink' : 'text-zinc-500'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 border border-ink px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-ink"
            >
              Make a Referral
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}
