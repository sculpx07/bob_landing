import { ArrowRight } from 'lucide-react'
import { Section, SectionHeader } from '@/components/layout/PageShell'
import { THEATRES } from '@/content/landing'
import { whatsappLink } from '@/content/site'

export function Theatres() {
  return (
    <Section id="theatres">
      <SectionHeader
        centered
        eyebrow="Our Theatres"
        title="Pick the room that fits your night"
        subtitle="Four themed private theatres, each with its own mood and seating."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {THEATRES.map((t) => (
          <article key={t.id} className="rounded-card overflow-hidden border border-border-subtle bg-bg-surface flex flex-col">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={t.image} alt={`${t.name} theatre`} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-display text-xl font-semibold text-text-primary">{t.name}</h3>
              <p className="text-text-secondary text-sm mt-2 flex-1">{t.blurb}</p>
              <a href={whatsappLink(`Hi! I'd like to book the ${t.name} theatre.`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-gold-400 text-sm font-medium hover:gap-2.5 transition-all">
                Book {t.name} via WhatsApp <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
