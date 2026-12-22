// Static site details. Replace the placeholders marked TODO with the real values.
export const SITE = {
  name: 'BOB Talkies',
  tagline: 'Premium Private Theatre in Hyderabad',
  // TODO: real numbers / links (digits only for WhatsApp, country code first)
  whatsappNumber: '919888994989',
  phone: { display: '+91-98889 94989', href: 'tel:+919888994989' },
  location: 'Hyderabad',
  address: [
    'BOB Talkies (Private Theatres),',
    'Plot 2 & 3, 4th Floor, SR A2Z Heights,',
    'Gokul Plots Junction, near KPHB 9th Phase,',
    'Kukatpally, Hyderabad 500085',
  ].join('\n'),
  get mapUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.address.replace(/\n/g, ' '))}`
  },
  instagramUrl: 'https://www.instagram.com/',
  // TODO: link to your Google reviews page; the "See all reviews on Google" button shows once this is set
  googleReviewsUrl: '',
  // TODO: PLACEHOLDER numbers (bob-talkies' defaults, not verified). Replace with your real Google rating and review count.
  googleRating: 4.9,
  googleReviewCount: 847,
  facebookUrl: 'https://www.facebook.com/',
  youtubeUrl: 'https://www.youtube.com/',
} as const

export const BOOK_MESSAGE = "Hi! I'd like to book a slot at BOB Talkies."

export const whatsappLink = (text = "Hi! I'd like to know more about BOB Talkies.") =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`

export const NAV_LINKS = [
  { label: 'Theatres', href: '#theatres' },
  { label: 'Celebrations', href: '#celebrations' },
  { label: 'How it works', href: '#how-it-works' },
] as const
