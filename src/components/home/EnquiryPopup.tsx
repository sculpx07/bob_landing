import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { EnquiryForm } from '@/components/home/EnquiryBar'
import { useLanding } from '@/features/landing/LandingProvider'

const SENT_KEY = 'bob-enquiry-sent'
const SHOWN_KEY = 'bob-enquiry-shown'

/**
 * Opens the enquiry form as a modal some seconds after the page loads (set in the admin), only once per visit.
 * It does not come back after being closed, and never shows once an enquiry has been sent.
 */
export function EnquiryPopup() {
  const { enabled, delaySeconds } = useLanding().popup
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!enabled) return
    try {
      if (localStorage.getItem(SENT_KEY) === '1' || sessionStorage.getItem(SHOWN_KEY) === '1') return
    } catch { /* storage blocked: still show it */ }
    const t = setTimeout(() => {
      try { sessionStorage.setItem(SHOWN_KEY, '1') } catch { /* ignore */ }
      setOpen(true)
    }, delaySeconds * 1000)
    return () => clearTimeout(t)
  }, [enabled, delaySeconds])

  const close = useCallback(() => setOpen(false), [])

  const onSent = useCallback(() => {
    try { localStorage.setItem(SENT_KEY, '1') } catch { /* ignore */ }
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
