import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { EnquiryForm } from '@/components/home/EnquiryBar'

const DELAY_MS = 15_000
const SENT_KEY = 'bob-enquiry-sent'

/**
 * Opens the enquiry form as a modal 15 seconds after the page loads, and again 15 seconds after
 * each time the visitor closes it. It never stacks, and it stops for good once an enquiry is sent.
 */
export function EnquiryPopup() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(() => {
    try { return localStorage.getItem(SENT_KEY) === '1' } catch { return false }
  })
  const dialog = useRef<HTMLDivElement>(null)

  // the countdown only runs while the popup is closed and no enquiry has been sent
  useEffect(() => {
    if (open || sent) return
    const t = setTimeout(() => setOpen(true), DELAY_MS)
    return () => clearTimeout(t)
  }, [open, sent])

  const close = useCallback(() => setOpen(false), [])

  const onSent = useCallback(() => {
    try { localStorage.setItem(SENT_KEY, '1') } catch { /* ignore */ }
    setSent(true)
    setOpen(false)
  }, [])

  // Esc closes, background does not scroll while open, focus moves into the dialog
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, close])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <style>{`
        @keyframes popIn { from { opacity: 0; transform: translateY(24px) scale(.96); } to { opacity: 1; transform: none; } }
        @keyframes popFade { from { opacity: 0; } to { opacity: 1; } }
        .pop-card { animation: popIn .45s cubic-bezier(.2,.8,.2,1) both; }
        .pop-back { animation: popFade .3s ease both; }
        @media (prefers-reduced-motion: reduce) { .pop-card, .pop-back { animation: none; } }
      `}</style>
      <div aria-hidden="true" className="pop-back fixed inset-0 bg-[#12011a]/80 backdrop-blur-sm" />

      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Enquiry form"
        tabIndex={-1}
        className="pop-card relative my-auto w-full max-w-xl rounded-3xl border border-gold-400/60 bg-gradient-to-br from-[#4a1156] via-[#2a0430] to-[#1a0220] shadow-[0_30px_90px_rgba(0,0,0,0.7),0_0_50px_rgba(245,199,106,0.25)] outline-none"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
        >
          <X size={18} />
        </button>
        <EnquiryForm variant="popup" onSent={onSent} />
      </div>
    </div>
  )
}
