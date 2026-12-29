import { useLanding } from '@/features/landing/LandingProvider'
import { PageShell } from '@/components/layout/PageShell'
import { Seo } from '@/components/seo/Seo'
import { SectionReveal } from '@/components/home/SectionReveal'
import { Hero } from '@/components/home/Hero'
import { EnquiryBar } from '@/components/home/EnquiryBar'
import { EnquiryPopup } from '@/components/home/EnquiryPopup'
import { VibeHallVideo } from '@/components/home/VibeHallVideo'
import { Theatres } from '@/components/home/Theatres'
import { Celebrations } from '@/components/home/Celebrations'
import { HowItWorks } from '@/components/home/HowItWorks'
import { GoogleReviews } from '@/components/home/GoogleReviews'
import { FinalCta } from '@/components/home/FinalCta'

export default function HomePage() {
  const { seo, vibeHall, reviews } = useLanding()
  return (
    <PageShell>
      <Seo title={seo.title} description={seo.description} ogImage={seo.image} />
      <Hero />
      <EnquiryBar />
      {vibeHall.enabled && <SectionReveal style="rise"><VibeHallVideo /></SectionReveal>}
      <SectionReveal style="curtain"><Theatres /></SectionReveal>
      <SectionReveal style="rise"><Celebrations /></SectionReveal>
      <SectionReveal style="unfold"><HowItWorks /></SectionReveal>
      {reviews.enabled && reviews.items.length > 0 && <SectionReveal style="rise"><GoogleReviews /></SectionReveal>}
      <SectionReveal style="zoom"><FinalCta /></SectionReveal>
      <EnquiryPopup />
    </PageShell>
  )
}
