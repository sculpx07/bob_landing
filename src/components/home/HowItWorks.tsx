import { Section, SectionHeader } from '@/components/layout/PageShell'
import { STEPS } from '@/content/landing'

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeader centered eyebrow="How it works" title="Book in three simple steps" />
      <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="text-center">
            <div className="relative w-16 h-16 mx-auto rounded-full bg-gold-gradient text-[#2a0430] flex items-center justify-center shadow-gold-glow">
              <Icon size={28} aria-hidden="true" />
              <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white text-[#2a0430] text-xs font-bold flex items-center justify-center">{i + 1}</span>
            </div>
            <h3 className="font-display text-xl font-semibold text-text-primary mt-5">{title}</h3>
            <p className="text-text-secondary text-sm mt-2 max-w-xs mx-auto leading-relaxed">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
