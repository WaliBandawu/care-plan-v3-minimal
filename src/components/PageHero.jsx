export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="bg-white border-b border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {eyebrow && (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">{eyebrow}</p>
        )}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-ink max-w-4xl">{title}</h1>
        {subtitle && <p className="mt-6 text-lg text-zinc-500 max-w-2xl border-l-2 border-ink pl-5">{subtitle}</p>}
      </div>
    </section>
  )
}
