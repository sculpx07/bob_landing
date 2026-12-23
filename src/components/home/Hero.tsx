import { Phone } from 'lucide-react'
// imported (not in public/) so every build names the file after its content
import heroVideo from '@/assets/hero.mp4'
import heroPoster from '@/assets/hero-poster.jpg'
import { Button } from '@/components/ui/Button'
import { BOOK_MESSAGE, SITE, whatsappLink } from '@/content/site'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] flex items-center overflow-hidden">
      {/* background video: muted + looping so browsers allow autoplay; the poster shows until it loads */}
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src={heroVideo}
        poster={heroPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#2a0430]/55 via-[#2a0430]/30 to-[#430948]" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-32 md:pt-36 pb-24 md:pb-32 text-center">
        <p className="text-gold-400 text-sm font-medium tracking-[0.3em] uppercase mb-5">Private Theatre · Hyderabad</p>
        <h1 className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] max-w-4xl mx-auto">
          Hyderabad's{' '}
          <span className="relative inline-block">
            <span className="hero-shine-text">#1 Private Celebrations venue.</span>
            <span className="hero-sparkle sp1" aria-hidden="true">✦</span>
            <span className="hero-sparkle sp2" aria-hidden="true">✦</span>
            <span className="hero-sparkle sp3" aria-hidden="true">✦</span>
            <span className="hero-sparkle sp4" aria-hidden="true">✦</span>
          </span>
        </h1>
        <p className="text-white/80 text-base md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          Book Your Perfect Celebration: Birthdays, Anniversaries, Date Nights &amp; More!
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="xl" variant="whatsapp">
            <a href={whatsappLink(BOOK_MESSAGE)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> Book via WhatsApp</a>
          </Button>
          <Button asChild size="xl">
            <a href={SITE.phone.href}><Phone size={20} /> Book via Call</a>
          </Button>
        </div>

        <p className="mt-6 text-white/70 text-sm md:text-base">
          Planning a bigger event?{' '}
          <a
            href="https://bobtalkies.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-400 font-medium underline underline-offset-4 hover:text-gold-300"
          >
            Visit bobtalkies.com →
          </a>
        </p>
      </div>
    </section>
  )
}
