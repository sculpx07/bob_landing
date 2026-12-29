import { useLanding } from './LandingProvider'

/** Contact details as ready-made links. */
export function useContact() {
  const { contact } = useLanding()
  return {
    ...contact,
    phoneHref: `tel:${contact.phone.replace(/[^\d+]/g, '')}`,
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`BOB Talkies, ${contact.address.replace(/\n/g, ' ')}`)}`,
    whatsappLink: (text: string) => `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`,
  }
}
