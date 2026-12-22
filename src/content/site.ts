// Static site details. Replace the placeholders marked TODO with the real values.
export const SITE = {
  name: 'BOB Talkies',
  tagline: 'Premium Private Theatre in Hyderabad',
  // TODO: real numbers / links (digits only for WhatsApp, country code first)
  whatsappNumber: '910000000000',
  phone: { display: '+91 00000 00000', href: 'tel:+910000000000' },
  address: 'Hyderabad, Telangana', // TODO: full address
  instagramUrl: 'https://www.instagram.com/',
  facebookUrl: 'https://www.facebook.com/',
  youtubeUrl: 'https://www.youtube.com/',
} as const

export const BOOK_MESSAGE = "Hi! I'd like to book a slot at BOB Talkies."

export const whatsappLink = (text = "Hi! I'd like to know more about BOB Talkies.") =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`

export const NAV_LINKS = [
  { label: 'Celebrations', href: '#celebrations' },
  { label: 'Theatres', href: '#theatres' },
  { label: 'Why BOB', href: '#why-bob' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
] as const
