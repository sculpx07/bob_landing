/** Reply of GET /landing (bob-admin src/serializers/landing.serializer.js). Edited in the admin panel. */
export interface LandingData {
  seo: { title: string; description: string; image: string }
  contact: {
    city: string
    phone: string
    /** digits only, country code first */
    whatsappNumber: string
    address: string
    instagramUrl: string
    facebookUrl: string
    youtubeUrl: string
  }
  hero: Heading & { eyebrow: string; subtitle: string; video: string; poster: string }
  enquiry: Heading & { eyebrow: string; note: string }
  vibeHall: Heading & { enabled: boolean; eyebrow: string; titleEnd: string; text: string; badge: string; badgeNote: string; specs: string[]; video: string }
  theatres: Heading & { subtitle: string; buttonText: string; items: Theatre[] }
  celebrations: Heading & { eyebrow: string; titleEnd: string; items: Celebration[] }
  steps: Heading & { eyebrow: string; items: Step[] }
  reviews: Heading & { enabled: boolean; rating: number; count: number; url: string; items: GoogleReview[] }
  cta: Heading & { badge: string; text: string; points: string[] }
  footer: { text: string }
}

interface Heading {
  title: string
  /** the coloured words after the title */
  titleHighlight: string
}

export interface Theatre {
  id: string
  name: string
  image: string
  guestsMin: number
  guestsMax: number
  /** name '' = no theme line */
  theme: { name: string; emoji: string; color: string }
}

export interface Celebration {
  id: string
  label: string
  image: string
}

export interface Step {
  title: string
  text: string
}

export interface GoogleReview {
  id: string
  authorName: string
  authorUrl: string
  authorPhotoUrl: string
  rating: number
  text: string
  /** "2 months ago" */
  relativeTime: string
}
