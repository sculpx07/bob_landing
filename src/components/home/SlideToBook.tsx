import { useEffect, useRef, useState } from 'react'
import { ChevronsRight, Clapperboard, Sparkles } from 'lucide-react'

const URL = 'https://bobtalkies.com/'
const HANDLE = 68 // px, handle diameter
const PAD = 6

/**
 * "Slide to book": drag the golden clapper to the end of the track to open the website.
 * It is a real link underneath, so a plain click, tap or keyboard Enter works too.
 */
export function SlideToBook() {
  const track = useRef<HTMLAnchorElement>(null)
  const drag = useRef<{ startX: number; startOffset: number; moved: boolean } | null>(null)
  const [x, setX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [done, setDone] = useState(false)

  const maxX = () => (track.current?.clientWidth ?? 320) - HANDLE - PAD * 2

  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => { setDone(false); setX(0) }, 1800)
    return () => clearTimeout(t)
  }, [done])

  const onDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (done) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startX: e.clientX, startOffset: x, moved: false }
    setDragging(true)
  }
  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.startX
    if (Math.abs(dx) > 4) d.moved = true
    setX(Math.min(Math.max(d.startOffset + dx, 0), maxX()))
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    setDragging(false)
    if (!d?.moved) return
    if (x >= maxX() * 0.82) {
      setX(maxX())
      setDone(true)
      window.open(URL, '_blank', 'noopener,noreferrer')
    } else {
      setX(0)
    }
  }

  const progress = maxX() > 0 ? x / maxX() : 0

  return (
    <div className="relative mx-auto mt-10 w-full max-w-lg">
      <style>{`
        @keyframes sbSpin { to { transform: rotate(360deg); } }
        @keyframes sbText { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @keyframes sbNudge { 0%, 100% { transform: translateX(0); opacity: .5; } 50% { transform: translateX(6px); opacity: 1; } }
        @keyframes sbHalo { 0%, 100% { opacity: .5; } 50% { opacity: .9; } }
        .sb-spin { animation: sbSpin 5s linear infinite; }
        .sb-text { background: linear-gradient(100deg, rgba(255,255,255,.45) 35%, #fff 50%, rgba(255,255,255,.45) 65%) 0 0 / 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: sbText 3.2s linear infinite; }
        .sb-nudge { animation: sbNudge 1.2s ease-in-out infinite; }
        .sb-halo { animation: sbHalo 2.4s ease-in-out infinite; }
        @keyframes sbRing { 0% { box-shadow: 0 0 0 0 rgba(245,199,106,.75); } 100% { box-shadow: 0 0 0 22px rgba(245,199,106,0); } }
        .sb-ring { animation: sbRing 1.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .sb-spin, .sb-text, .sb-nudge, .sb-halo, .sb-ring { animation: none; } }
      `}</style>

      {/* ambient gold glow */}
      <div aria-hidden="true" className="sb-halo pointer-events-none absolute -inset-x-12 -inset-y-8 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,199,106,0.8),transparent_70%)] blur-2xl" />

      <p className="mb-3 text-center text-xs font-extrabold uppercase tracking-[0.35em] text-gold-400 drop-shadow-[0_0_10px_rgba(245,199,106,0.8)]">★ Book online ★</p>

      <a
        ref={track}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        href={URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book via Website, bobtalkies.com"
        onClick={(e) => { if (drag.current?.moved || done) e.preventDefault() }}
        className="group relative block h-[84px] select-none overflow-hidden rounded-full p-[2px] shadow-[0_0_0_1px_rgba(245,199,106,0.6),0_0_45px_rgba(245,199,106,0.55),0_18px_50px_rgba(0,0,0,0.5)] outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        style={{ touchAction: 'pan-y' }}
      >
        {/* rotating gold light running around the border */}
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="sb-spin block shrink-0 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_240deg,#F5C76A_300deg,#fff_330deg,transparent_360deg)]" style={{ width: 520, height: 520 }} />
        </span>

        {/* glass track */}
        <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#3a0a45] via-[#4a1156] to-[#3a0a45] backdrop-blur-md">
          {/* gold fill that follows the handle */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#C9953A]/70 via-[#F5C76A]/80 to-[#FFE3A0]"
            style={{ width: x + HANDLE + PAD, transition: dragging ? 'none' : 'width .4s cubic-bezier(.2,.8,.2,1)' }}
          />

          {/* label */}
          <span className="relative z-[1] flex flex-col items-center pl-[84px] pr-4 text-center sm:pl-[92px] sm:pr-6 leading-tight" style={{ opacity: 1 - progress * 1.4 }}>
            <span className="sb-text whitespace-nowrap text-lg font-extrabold tracking-normal sm:text-2xl sm:tracking-wide">Slide to Book<span className="hidden sm:inline"> via Website</span></span>
            <span className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px] sm:tracking-[0.25em] text-gold-400/90">
              bobtalkies.com <ChevronsRight size={14} className="sb-nudge" aria-hidden="true" />
            </span>
          </span>

          {/* success label */}
          <span
            aria-hidden="true"
            className="absolute inset-0 z-[1] flex items-center justify-center gap-2 text-lg font-extrabold text-[#2a0430] transition-opacity duration-300"
            style={{ opacity: done ? 1 : 0 }}
          >
            <Sparkles size={20} /> Opening BOB Talkies…
          </span>

          {/* draggable golden clapper */}
          <span
            role="presentation"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="sb-ring absolute left-[6px] top-1/2 z-[2] flex cursor-grab items-center justify-center rounded-full bg-gradient-to-br from-[#FFE3A0] via-[#F5C76A] to-[#C9953A] text-[#2a0430] shadow-[0_6px_20px_rgba(245,199,106,0.65),inset_0_2px_4px_rgba(255,255,255,0.7)] active:cursor-grabbing"
            style={{
              width: HANDLE,
              height: HANDLE,
              marginTop: -HANDLE / 2,
              transform: `translateX(${x}px) rotate(${progress * 360}deg) scale(${dragging ? 1.08 : 1})`,
              transition: dragging ? 'none' : 'transform .45s cubic-bezier(.2,.8,.2,1)',
              touchAction: 'none',
            }}
          >
            <Clapperboard size={32} aria-hidden="true" />
          </span>
        </span>
      </a>
    </div>
  )
}
