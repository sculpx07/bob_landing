import { STATS } from '@/content/landing'

export function StatsStrip() {
  return (
    <div className="border-y border-white/10 bg-white/[0.04]">
      <dl className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {STATS.map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-3xl md:text-4xl font-bold text-gold-400">{s.value}</dd>
            <p className="text-white/65 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </dl>
    </div>
  )
}
