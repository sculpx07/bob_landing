import { Phone } from 'lucide-react'
import { useLanding } from '@/features/landing/LandingProvider'
import { useContact } from '@/features/landing/useContact'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export function WhatsAppFab() {
  const { messages } = useLanding()
  const { phoneHref, whatsappLink } = useContact()
  return (
    <>
      {/* call button: mobile only, stacked just above the WhatsApp button */}
      <a
        href={phoneHref}
        aria-label="Call us"
        className="md:hidden fixed bottom-[5.5rem] right-5 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-[#FFE3A0] via-[#F5C76A] to-[#C9953A] text-[#2a0430] flex items-center justify-center shadow-lg shadow-[#F5C76A]/40 transition-transform active:scale-95"
      >
        <Phone size={26} aria-hidden="true" />
      </a>

      <a
        href={whatsappLink(messages.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#1ebe59] transition-colors active:scale-95"
      >
        <WhatsAppIcon size={28} />
      </a>
    </>
  )
}
