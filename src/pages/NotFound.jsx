import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <p className="text-7xl font-extrabold text-ink mb-4">404</p>
      <h1 className="text-2xl font-bold text-ink mb-4">Page Not Found</h1>
      <p className="text-zinc-500 mb-8">Sorry, we couldn't find the page you were looking for.</p>
      <Link to="/" className="inline-block bg-ink px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white">
        Back to Home
      </Link>
    </div>
  )
}
