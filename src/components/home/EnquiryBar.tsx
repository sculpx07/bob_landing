import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { enquiryMessage, saveEnquiry, type Enquiry } from '@/features/enquiry/enquiry'
import { useLanding } from '@/features/landing/LandingProvider'
import { useContact } from '@/features/landing/useContact'

// dark, glassy inputs with a gold focus ring, the same look as the rest of the site
const input =
  'w-full h-12 rounded-xl border border-white/20 bg-white/10 px-4 text-[15px] text-white placeholder:text-white/55 ' +
  'transition-colors focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40 [color-scheme:dark]'

/** Every field of the form is required. */
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/65">{label} *</span>
      {children}
    </label>
  )
}

/** The full number, or null when it cannot be right (the same rule as the API). */
function toMobile(code: string, phone: string) {
  const digits = phone.replace(/\D/g, '').replace(/^0+/, '')
  const mobile = `${code}${digits}`
  return (code === '+91' ? /^\+91[6-9]\d{9}$/ : /^\+\d{8,15}$/).test(mobile) ? mobile : null
}

/** Today as yyyy-mm-dd, in the visitor's time zone. */
const today = () => new Date().toLocaleDateString('en-CA')

/** The enquiry form. "bar" is the wide card on the page, "popup" is the stacked version inside the modal. */
export function EnquiryForm({ variant = 'bar', onSent }: { variant?: 'bar' | 'popup'; onSent?: () => void }) {
  const headingId = useId()
  const popup = variant === 'popup'
  const { enquiry: heading, form: copy, messages, celebrations } = useLanding()
  const { whatsappLink } = useContact()
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const events = [...celebrations.items, { id: 'other', label: copy.otherEvent }]

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const name = get('name')
    const email = get('email')
    const mobile = toMobile(get('code'), get('phone'))
    const event = events.find((x) => x.id === get('event'))
    const date = get('date')
    if (name.length < 2) return setError('Please enter your name.')
    if (!mobile) return setError('Please enter a valid phone number.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid email address.')
    if (!event) return setError('Please select an event.')
    if (!date) return setError('Please pick a date.')
    if (date < today()) return setError('Please pick a date from today onwards.')
    setError('')

    const enquiry: Enquiry = { name, mobile, email, event, date, consentWhatsapp: data.has('consentWhatsapp'), website: get('website') }
    // WhatsApp must open during the click itself, or browsers block it: the enquiry is saved at the same time
    setSent(false)
    saveEnquiry(enquiry).then(() => setSent(true)).catch((err: unknown) => {
      console.error('Could not save the enquiry:', err)
      setError(copy.failureText)
    })
    window.open(whatsappLink(enquiryMessage(messages.enquiry, copy, enquiry)), '_blank', 'noopener,noreferrer')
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
          <p className="text-gold-400 text-xs font-medium tracking-[0.3em] uppercase mb-2">{heading.eyebrow}</p>
          <h2 id={headingId} className="font-display text-2xl md:text-3xl font-bold text-white">
            {heading.title} <span className="bg-gradient-to-r from-[#F5C76A] via-[#E8A83E] to-[#F5C76A] bg-clip-text text-transparent">{heading.titleHighlight}</span>
          </h2>
        </div>

        <div className={`grid grid-cols-1 gap-4 ${popup ? 'sm:grid-cols-2' : 'md:grid-cols-3'}`}>
          <Field label={copy.nameLabel}>
            <input name="name" type="text" placeholder={copy.namePlaceholder} autoComplete="name" required className={input} />
          </Field>

          <Field label={copy.phoneLabel}>
            <div className="flex gap-2">
              <select name="code" aria-label="Country code" defaultValue={copy.countryCodes[0]} className={`${input} !w-[88px] shrink-0 !px-2`}>
                {copy.countryCodes.map((c) => <option key={c} value={c} className="bg-[#2a0430]">{c}</option>)}
              </select>
              <input name="phone" type="tel" inputMode="tel" placeholder={copy.phonePlaceholder} autoComplete="tel-national" required className={input} />
            </div>
          </Field>

          <Field label={copy.emailLabel}>
            <input name="email" type="email" placeholder={copy.emailPlaceholder} autoComplete="email" required className={input} />
          </Field>

          <Field label={copy.eventLabel}>
            <select name="event" defaultValue="" required className={`${input} appearance-auto`}>
              <option value="" disabled className="bg-[#2a0430]">{copy.eventPlaceholder}</option>
              {events.map((e) => <option key={e.id} value={e.id} className="bg-[#2a0430]">{e.label}</option>)}
            </select>
          </Field>

          <Field label={copy.dateLabel}>
            <input name="date" type="date" min={today()} required className={input} />
          </Field>

          <div className={`flex items-end ${popup ? 'sm:col-span-2' : ''}`}>
            <Button type="submit" size="lg" fullWidth className="h-12 rounded-xl">
              {copy.buttonText} <Send size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <label className="mt-4 flex items-center justify-center gap-2 text-sm text-white/70">
          <input name="consentWhatsapp" type="checkbox" className="h-4 w-4 rounded border-white/30 bg-white/10 text-gold-400 focus:ring-gold-400/40" />
          {copy.consentText}
        </label>
        {/* honeypot: hidden from people, filled by bots */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        {error && <p role="alert" className="mt-4 text-center text-sm text-[#ffb4b4]">{error}</p>}
        {sent && <p role="status" className="mt-4 text-center text-sm font-semibold text-gold-400">{copy.successText}</p>}
        <p className="mt-4 text-center text-xs text-white/50">{heading.note}</p>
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
