import { Section, SectionHeader } from '@/components/layout/PageShell'
import { PERKS } from '@/content/landing'

export function WhyBob() {
  return (
    <Section id="why-bob">
      <SectionHeader centered eyebrow="Why BOB Talkies" title="Everything is taken care of" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PERKS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-card border border-border-subtle bg-bg-surface p-6">
            <div className="w-11 h-11 rounded-full bg-gold-400/15 text-gold-400 flex items-center justify-center mb-4">
              <Icon size={22} aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-text-primary">{title}</h3>
            <p className="text-text-secondary text-sm mt-2 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
