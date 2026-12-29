import { config } from '@/lib/config'
import { getAttribution } from './attribution'

export interface Enquiry {
  name: string
  /** with the country code, e.g. "+919876543210" */
  mobile: string
  email: string
  event: { id: string; label: string }
  /** YYYY-MM-DD */
  date: string
  consentWhatsapp: boolean
  /** a field people never see: only bots fill it */
  website: string
}

/** "2027-01-31" -> "31-01-2027" */
const prettyDate = (iso: string) => iso.split('-').reverse().join('-')

/** Saves the enquiry in Admin → Leads. `keepalive`: it is still sent when WhatsApp takes over the screen. */
export async function saveEnquiry({ event, ...enquiry }: Enquiry): Promise<void> {
  const res = await fetch(`${config.apiBaseUrl}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      ...enquiry,
      occasion: event.id,
      message: `Landing page enquiry: ${event.label} on ${prettyDate(enquiry.date)}`,
      source: 'landing_page',
      attribution: getAttribution(),
    }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
}

/** The same enquiry as a WhatsApp message. */
export const enquiryMessage = ({ name, mobile, email, event, date }: Enquiry) =>
  [
    "Hi! I'd like to enquire about a celebration at BOB Talkies.",
    `Name: ${name}`,
    `Phone: ${mobile}`,
    `Event: ${event.label}`,
    `Date: ${prettyDate(date)}`,
    `Email: ${email}`,
  ].join('\n')
