import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { EVENT_TYPES } from '@/content/landing'
import { whatsappLink } from '@/content/site'

const COUNTRY_CODES = ['+91', '+1', '+44', '+971', '+65', '+61']

// dark, glassy inputs with a gold focus ring, the same look as the rest of the site
const input =
  'w-full h-12 rounded-xl border border-white/20 bg-white/10 px-4 text-[15px] text-white placeholder:text-white/55 ' +
  'transition-colors focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40 [color-scheme:dark]'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/65">{label}</span>
      {children}
    </label>
  )
}

/** "dd-mm-yyyy" for the message, from the date input's yyyy-mm-dd */
const prettyDate = (iso: string) => (iso ? iso.split('-').reverse().join('-') : '')

/** The enquiry form. "bar" is the wide card on the page, "popup" is the stacked version inside the modal. */
export function EnquiryForm({ variant = 'bar', onSent }: { variant?: 'bar' | 'popup'; onSent?: () => void }) {
  const headingId = useId()
  const popup = variant === 'popup'
  const [error, setError] = useState('')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const name = get('name')
    const email = get('email')
    const phone = get('phone')
    const phoneDigits = phone.replace(/\D/g, '')
    if (!name) return setError('Please enter your name.')
    if (phoneDigits.length < 7 || phoneDigits.length > 15) return setError('Please enter a valid phone number.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid email address.')
    if (!get('event')) return setError('Please select an event.')
    if (!get('date')) return setError('Please pick a date.')
    setError('')
    const lines = [
      "Hi! I'd like to enquire about a celebration at BOB Talkies.",
      `Name: ${name}`,
      `Phone: ${get('code')} ${phone}`,
      `Event: ${get('event')}`,
      `Date: ${prettyDate(get('date'))}`,
      `Email: ${email}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    onSent?.()
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={headingId}
      className={popup ? 'p-6 sm:p-8' : 'mx-auto max-w-5xl rounded-3xl border border-gold-400/40 bg-gradient-to-br from-white/[0.14] to-white/[0.05] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45),0_0_30px_rgba(245,199,106,0.12)] backdrop-blur-xl md:p-8'}
    >
        <div className="mb-6 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.3em] uppercase mb-2">Plan your celebration</p>
          <h2 id={headingId} className="font-display text-2xl md:text-3xl font-bold text-white">
            Tell us about your <span className="bg-gradient-to-r from-[#F5C76A] via-[#E8A83E] to-[#F5C76A] bg-clip-text text-transparent">special day</span>
          </h2>
        </div>

        <div className={`grid grid-cols-1 gap-4 ${popup ? 'sm:grid-cols-2' : 'md:grid-cols-3'}`}>
          <Field label="Name *">
            <input name="name" type="text" placeholder="Your name" autoComplete="name" required className={input} />
          </Field>

          <Field label="Phone *">
            <div className="flex gap-2">
              <select name="code" aria-label="Country code" defaultValue="+91" className={`${input} !w-[88px] shrink-0 !px-2`}>
                {COUNTRY_CODES.map((c) => <option key={c} value={c} className="bg-[#2a0430]">{c}</option>)}
              </select>
              <input name="phone" type="tel" inputMode="tel" placeholder="Phone number" autoComplete="tel-national" required className={input} />
            </div>
          </Field>

          <Field label="Email *">
            <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required className={input} />
          </Field>

          <Field label="Event *">
            <select name="event" defaultValue="" required className={`${input} appearance-auto`}>
              <option value="" disabled className="bg-[#2a0430]">Select event</option>
              {EVENT_TYPES.map((t) => <option key={t} value={t} className="bg-[#2a0430]">{t}</option>)}
            </select>
          </Field>

          <Field label="Date *">
            <input name="date" type="date" required className={input} />
          </Field>

          <div className={`flex items-end ${popup ? 'sm:col-span-2' : ''}`}>
            <Button type="submit" size="lg" fullWidth className="h-12 rounded-xl">
              Send Enquiry <Send size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>

        {error && <p role="alert" className="mt-4 text-center text-sm text-[#ffb4b4]">{error}</p>}
        <p className="mt-4 text-center text-xs text-white/50">We will reply on WhatsApp with slots and pricing.</p>
    </form>
  )
}

export function EnquiryBar() {
  return (
    <section aria-label="Enquiry" className="relative z-10 -mt-14 md:-mt-20 px-4 md:px-6">
      <EnquiryForm />
    </section>
  )
}
