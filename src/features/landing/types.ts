/** Reply of GET /landing (bob-admin src/serializers/landing.serializer.js). Edited in the admin panel. */
export interface LandingData {
  seo: { title: string; description: string; image: string }
  /** logo '' = the built-in one */
  branding: { logo: string }
  /** '' = the link is not shown */
  nav: { theatres: string; celebrations: string; steps: string }
  /** the two booking buttons, used all over the page */
  buttons: { whatsapp: string; call: string }
  /** what the WhatsApp buttons write; {name} = the theatre or celebration (lib/utils/withName.ts) */
  messages: { general: string; book: string; theatre: string; allTheatres: string; celebration: string; vibeHall: string; vibeHallGroup: string; enquiry: string }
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
  form: FormTexts
  popup: { enabled: boolean; delaySeconds: number }
  vibeHall: Heading & { enabled: boolean; eyebrow: string; titleEnd: string; text: string; badge: string; badgeNote: string; specs: string[]; groupButtonText: string; video: string }
  theatres: Heading & { subtitle: string; guestsLabel: string; buttonText: string; items: Theatre[] }
  celebrations: Heading & { eyebrow: string; titleEnd: string; buttonText: string; items: Celebration[] }
  steps: Heading & { eyebrow: string; stepLabel: string; items: Step[] }
  reviews: Heading & { enabled: boolean; rating: number; count: number; url: string; buttonText: string; items: GoogleReview[] }
  cta: Heading & { badge: string; text: string; points: string[] }
  footer: { text: string; menuTitle: string; contactTitle: string; whatsappText: string; copyright: string }
}

/** The fields of the enquiry form. The labels are also used in its WhatsApp message. */
export interface FormTexts {
  nameLabel: string
  namePlaceholder: string
  phoneLabel: string
  phonePlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  eventLabel: string
  eventPlaceholder: string
  /** last choice of the event list */
  otherEvent: string
  dateLabel: string
  buttonText: string
  consentText: string
  successText: string
  failureText: string
  /** "+91"; the first one is chosen at the start */
  countryCodes: string[]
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
  /** every photo of the theatre, the first one being `image` */
  images?: string[]
  guestsMin: number
  guestsMax: number
  /** each as typed in the admin; missing or '' = not shown */
  screenSize?: string
  resolution?: string
  soundSystem?: string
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
