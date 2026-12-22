import { Phone } from 'lucide-react'
import { Section } from '@/components/layout/PageShell'
import { Button } from '@/components/ui/Button'
import { BOOK_MESSAGE, SITE, whatsappLink } from '@/content/site'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export function FinalCta() {
  return (
    <Section>
      <div className="rounded-3xl border border-gold-400/40 bg-gradient-to-br from-white/10 to-white/[0.03] px-6 py-14 md:py-20 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
          Ready to make it a celebration to remember?
        </h2>
        <p className="text-white/75 mt-4 max-w-xl mx-auto">Day and night slots fill up fast on weekends. Pick your date and time and we will take care of the rest.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="xl" variant="whatsapp">
            <a href={whatsappLink(BOOK_MESSAGE)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> Book via WhatsApp</a>
          </Button>
          <Button asChild size="xl">
            <a href={SITE.phone.href}><Phone size={20} /> Book via Call</a>
          </Button>
        </div>
      </div>
    </Section>
  )
}
