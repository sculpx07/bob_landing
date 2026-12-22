import { Section, SectionHeader } from '@/components/layout/PageShell'
import { CELEBRATIONS } from '@/content/landing'

export function Celebrations() {
  return (
    <Section id="celebrations">
      <SectionHeader
        centered
        eyebrow="Celebrations"
        title="One theatre, every occasion"
        subtitle="Tell us what you are celebrating and we will set the room for it."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CELEBRATIONS.map(({ id, label, blurb, image, icon: Icon }) => (
          <article key={id} className="group relative overflow-hidden rounded-card border border-border-subtle aspect-[4/3] bg-bg-surface">
            <img src={image} alt={label} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0220]/90 via-[#1a0220]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <Icon size={20} className="text-gold-400 mb-2" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-white">{label}</h3>
              <p className="text-white/75 text-sm mt-1">{blurb}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
