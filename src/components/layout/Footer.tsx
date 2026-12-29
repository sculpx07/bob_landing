import { Phone, MapPin } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { useLanding } from '@/features/landing/LandingProvider'
import { useContact } from '@/features/landing/useContact'
import { useNavLinks } from '@/features/landing/useNavLinks'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { InstagramIcon } from '@/components/icons/InstagramIcon'
import { FacebookIcon } from '@/components/icons/FacebookIcon'
import { YoutubeIcon } from '@/components/icons/YoutubeIcon'

export function Footer() {
  const { footer, messages } = useLanding()
  const navLinks = useNavLinks()
  const { address, facebookUrl, instagramUrl, mapUrl, phone, phoneHref, whatsappLink, youtubeUrl } = useContact()
  const year = new Date().getFullYear()
  const socials = [
    { icon: <InstagramIcon size={16} />, href: instagramUrl, label: 'Instagram' },
    { icon: <FacebookIcon size={16} />, href: facebookUrl, label: 'Facebook' },
    { icon: <YoutubeIcon size={16} />, href: youtubeUrl, label: 'YouTube' },
  ].filter((s) => s.href)

  return (
    <footer className="bg-[#0a0710] border-t border-white/10 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr_1fr] gap-10 mb-10">
          <div className="flex flex-col gap-5">
            <Logo className="h-20 w-auto self-start" />
            <p className="text-white/55 text-sm leading-relaxed max-w-[240px]">
              {footer.text}
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-base uppercase tracking-wider mb-2">{footer.menuTitle}</h3>
            <div className="w-8 h-0.5 bg-[#c9a84c] mb-4 rounded-full" />
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/55 hover:text-white transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-base uppercase tracking-wider mb-2">{footer.contactTitle}</h3>
            <div className="w-8 h-0.5 bg-[#c9a84c] mb-4 rounded-full" />
            <div className="space-y-2.5 text-sm text-white/55">
              <a href={phoneHref} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={13} className="text-[#c9a84c] shrink-0" />
                {phone}
              </a>
              <a href={whatsappLink(messages.general)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <WhatsAppIcon size={13} className="text-[#c9a84c] shrink-0" />
                {footer.whatsappText}
              </a>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-white transition-colors">
                <MapPin size={13} className="text-[#c9a84c] shrink-0 mt-0.5" />
                <address className="not-italic whitespace-pre-line leading-relaxed">{address}</address>
              </a>
            </div>
            <div className="flex gap-3 mt-5">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/65 hover:text-[#c9a84c] hover:border-[#c9a84c] transition-colors">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 text-xs text-white/40 text-center">
          © {year} {footer.copyright}
        </div>
      </div>
    </footer>
  )
}
