import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { BOOK_MESSAGE, SITE, whatsappLink } from '@/content/site'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] flex items-center overflow-hidden">
      <img src="/bg.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-20 w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#2a0430]/70 via-[#2a0430]/60 to-[#430948]" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-28 pb-20 text-center">
        <p className="text-gold-400 text-sm font-medium tracking-[0.3em] uppercase mb-5">Private Theatre · Hyderabad</p>
        <h1 className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] max-w-4xl mx-auto">
          Your celebration,{' '}
          <span className="relative inline-block">
            <span className="hero-shine-text">on the big screen</span>
            <span className="hero-sparkle sp1" aria-hidden="true">✦</span>
            <span className="hero-sparkle sp2" aria-hidden="true">✦</span>
            <span className="hero-sparkle sp3" aria-hidden="true">✦</span>
            <span className="hero-sparkle sp4" aria-hidden="true">✦</span>
          </span>
        </h1>
        <p className="text-white/80 text-base md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          Birthdays, proposals, anniversaries and match nights in your own private theatre, with 4K projection, Dolby Atmos and in-house decoration.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="xl" variant="whatsapp">
            <a href={whatsappLink(BOOK_MESSAGE)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> Book via WhatsApp</a>
          </Button>
          <Button asChild size="xl">
            <a href={SITE.phone.href}><Phone size={20} /> Book via Call</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
