import { useEffect, useState } from 'react'
import { MapPin, Menu, Phone, X } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { useLanding } from '@/features/landing/LandingProvider'
import { useContact } from '@/features/landing/useContact'
import { useNavLinks } from '@/features/landing/useNavLinks'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export function Header() {
  const { buttons, messages } = useLanding()
  const navLinks = useNavLinks()
  const { city, mapUrl, phone, phoneHref, whatsappLink } = useContact()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'bg-[#2a0430]/95 backdrop-blur border-b border-white/10' : 'bg-transparent',
      )}
    >
      <div className="bg-gold-gradient text-[#2a0430]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-9 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold">
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline underline-offset-2" aria-label={`Open BOB Talkies in Google Maps (${city})`}>
            <MapPin size={15} aria-hidden="true" /> {city}
          </a>
          <a href={phoneHref} className="flex items-center gap-1.5 hover:underline underline-offset-2" aria-label={`Call us on ${phone}`}>
            <Phone size={15} aria-hidden="true" /> {phone}
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 md:h-24 flex items-center justify-between">
        <a href="#top" aria-label="BOB Talkies home">
          <Logo className="h-14 md:h-20 w-auto" />
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-white/75 hover:text-gold-400 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="md" variant="whatsapp" className="hidden sm:inline-flex">
            <a href={whatsappLink(messages.book)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} /> {buttons.whatsapp}
            </a>
          </Button>
          <Button asChild size="md" className="hidden md:inline-flex">
            <a href={phoneHref}><Phone size={16} /> {buttons.call}</a>
          </Button>
          <button
            type="button"
            className="lg:hidden text-white p-2"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden px-4 pb-5 flex flex-col gap-1" aria-label="Mobile">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-white/85 border-b border-white/10">
              {l.label}
            </a>
          ))}
          <Button asChild size="lg" variant="whatsapp" fullWidth className="mt-4">
            <a href={whatsappLink(messages.book)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> {buttons.whatsapp}
            </a>
          </Button>
          <Button asChild size="lg" fullWidth className="mt-2">
            <a href={phoneHref}><Phone size={18} /> {buttons.call}</a>
          </Button>
        </nav>
      )}
    </header>
  )
}
