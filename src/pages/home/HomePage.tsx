import { PageShell } from '@/components/layout/PageShell'
import { Seo } from '@/components/seo/Seo'
import { SectionReveal } from '@/components/home/SectionReveal'
import { Hero } from '@/components/home/Hero'
import { StatsStrip } from '@/components/home/StatsStrip'
import { VibeHallVideo } from '@/components/home/VibeHallVideo'
import { Theatres } from '@/components/home/Theatres'
import { WhyBob } from '@/components/home/WhyBob'
import { HowItWorks } from '@/components/home/HowItWorks'
import { FaqSection } from '@/components/home/FaqSection'
import { FinalCta } from '@/components/home/FinalCta'

export default function HomePage() {
  return (
    <PageShell>
      <Seo
        title="BOB Talkies — Premium Private Theatre in Hyderabad"
        description="Book a private theatre in Hyderabad for birthdays, anniversaries, proposals and every celebration. 4K projection, Dolby Atmos, in-house decoration and more."
      />
      <Hero />
      <StatsStrip />
      <SectionReveal style="rise"><VibeHallVideo /></SectionReveal>
      <SectionReveal style="curtain"><Theatres /></SectionReveal>
      <SectionReveal style="rise"><WhyBob /></SectionReveal>
      <SectionReveal style="unfold"><HowItWorks /></SectionReveal>
      <SectionReveal style="rise"><FaqSection /></SectionReveal>
      <SectionReveal style="zoom"><FinalCta /></SectionReveal>
    </PageShell>
  )
}
