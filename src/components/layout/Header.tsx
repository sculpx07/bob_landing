import { useEffect, useState } from 'react'
import { MapPin, Menu, Phone, X } from 'lucide-react'
import { LOGO_URL } from '@/lib/brand'
import { BOOK_MESSAGE, NAV_LINKS, SITE, whatsappLink } from '@/content/site'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export function Header() {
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
          <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline underline-offset-2" aria-label={`Open BOB Talkies in Google Maps (${SITE.location})`}>
            <MapPin size={15} aria-hidden="true" /> {SITE.location}
          </a>
          <a href={SITE.phone.href} className="flex items-center gap-1.5 hover:underline underline-offset-2" aria-label={`Call us on ${SITE.phone.display}`}>
            <Phone size={15} aria-hidden="true" /> {SITE.phone.display}
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 md:h-24 flex items-center justify-between">
        <a href="#top" aria-label="BOB Talkies home">
          <img src={LOGO_URL} alt="BOB Talkies" className="h-14 md:h-20 w-auto" />
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-white/75 hover:text-gold-400 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="md" variant="whatsapp" className="hidden sm:inline-flex">
            <a href={whatsappLink(BOOK_MESSAGE)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} /> Book via WhatsApp
            </a>
          </Button>
          <Button asChild size="md" className="hidden md:inline-flex">
            <a href={SITE.phone.href}><Phone size={16} /> Book via Call</a>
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
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-white/85 border-b border-white/10">
              {l.label}
            </a>
          ))}
          <Button asChild size="lg" variant="whatsapp" fullWidth className="mt-4">
            <a href={whatsappLink(BOOK_MESSAGE)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Book via WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" fullWidth className="mt-2">
            <a href={SITE.phone.href}><Phone size={18} /> Book via Call</a>
          </Button>
        </nav>
      )}
    </header>
  )
}
