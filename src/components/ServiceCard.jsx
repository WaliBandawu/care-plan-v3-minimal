export default function ServiceCard({ number, title, description, accentClass = 'text-brand-blue' }) {
  return (
    <div className="border-t border-zinc-200 py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
      <div className={`md:col-span-2 text-4xl font-extrabold ${accentClass}`}>{number}</div>
      <h3 className="md:col-span-4 text-lg font-bold text-ink">{title}</h3>
      <p className="md:col-span-6 text-sm leading-relaxed text-zinc-500">{description}</p>
    </div>
  )
}
