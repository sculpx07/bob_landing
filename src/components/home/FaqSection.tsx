import { Section, SectionHeader } from '@/components/layout/PageShell'
import { Accordion } from '@/components/ui/Accordion'
import { FAQS } from '@/content/landing'

export function FaqSection() {
  return (
    <Section id="faq">
      <SectionHeader centered eyebrow="FAQ" title="Good to know before you book" />
      <div className="max-w-3xl mx-auto">
        <Accordion items={FAQS} />
      </div>
    </Section>
  )
}
