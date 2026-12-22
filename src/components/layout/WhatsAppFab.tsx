import { whatsappLink } from '@/content/site'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#1ebe59] transition-colors active:scale-95"
    >
      <WhatsAppIcon size={28} />
    </a>
  )
}
