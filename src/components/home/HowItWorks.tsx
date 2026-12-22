import { Phone } from 'lucide-react'
import { STEPS } from '@/content/landing'
import { BOOK_MESSAGE, SITE, whatsappLink } from '@/content/site'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { cn } from '@/lib/utils/cn'

const PALETTE = ['#F5C76A', '#ff9bb8', '#a78bfa', '#34d399', '#ffffff', '#E8A83E']

/** Confetti scattered by a fixed formula, so the pattern never jumps between renders. */
const CONFETTI = Array.from({ length: 44 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  size: 6 + ((i * 7) % 9),
  rotate: (i * 47) % 180,
  color: PALETTE[i % PALETTE.length],
  shape: i % 3, // 0 = strip, 1 = dot, 2 = star
  delay: ((i * 13) % 50) / 10,
  duration: 5 + ((i * 11) % 40) / 10,
}))

function Balloon({ className, body, shade, delay = 0 }: { className: string; body: string; shade: string; delay?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 120" className={cn('hb-float pointer-events-none absolute', className)} style={{ animationDelay: `${delay}s` }}>
      <path d="M30 100 C 24 108, 36 112, 30 120" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
      <path d="M30 4 C 8 4, 2 28, 8 48 C 14 68, 26 76, 30 80 C 34 76, 46 68, 52 48 C 58 28, 52 4, 30 4 Z" fill={body} />
      <path d="M30 80 L 25 90 L 35 90 Z" fill={shade} />
      <ellipse cx="19" cy="24" rx="5" ry="9" fill="#fff" opacity="0.35" transform="rotate(-18 19 24)" />
    </svg>
  )
}

/** Party backdrop, CSS and SVG only: balloons and drifting confetti. */
function PartyBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* balloons */}
      <Balloon className="left-[3%] top-28 hidden w-14 md:block lg:w-20" body="#ff7aa8" shade="#d9487a" />
      <Balloon className="left-[8%] top-64 hidden w-10 lg:block" body="#F5C76A" shade="#c9953a" delay={1.2} />
      <Balloon className="right-[4%] top-32 hidden w-14 md:block lg:w-20" body="#a78bfa" shade="#7c5ce0" delay={0.6} />
      <Balloon className="right-[9%] top-72 hidden w-10 lg:block" body="#34d399" shade="#1fa876" delay={1.8} />

      {/* confetti */}
      {CONFETTI.map((c, i) => (
        <span
          key={i}
          className="hb-confetti absolute"
          style={{
            left: `${c.left}%`,
            top: `${c.top}%`,
            width: c.shape === 0 ? c.size * 0.5 : c.size,
            height: c.shape === 0 ? c.size * 1.6 : c.size,
            borderRadius: c.shape === 1 ? '50%' : 2,
            background: c.shape === 2 ? 'transparent' : c.color,
            color: c.color,
            fontSize: c.size * 1.6,
            lineHeight: 1,
            transform: `rotate(${c.rotate}deg)`,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
          }}
        >
          {c.shape === 2 ? '✦' : null}
        </span>
      ))}
    </div>
  )
}

// ticket outline: a half-circle notch bitten out of both sides at the tear line (56px above the bottom)
const NOTCH =
  'radial-gradient(circle 13px at 0 calc(100% - 56px), transparent 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle 13px at 100% calc(100% - 56px), transparent 97%, #000) right / 51% 100% no-repeat'

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-36 overflow-hidden py-20 md:py-28">
      <style>{`
        @keyframes hbFloat { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-16px) rotate(3deg); } }
        @keyframes hbConfetti { 0%, 100% { opacity: 0.25; translate: 0 0; } 50% { opacity: 0.7; translate: 0 -10px; } }
        @keyframes hbTrail { to { stroke-dashoffset: -24; } }
        .hb-trail { animation: hbTrail 1.6s linear infinite; }
        .hb-float { animation: hbFloat 6s ease-in-out infinite; }
        .hb-confetti { opacity: 0.4; animation: hbConfetti 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .hb-float, .hb-confetti, .hb-trail { animation: none; } }
      `}</style>
      <PartyBackdrop />

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" /> How it works
          </p>
          <h2 className="font-display text-3xl font-bold leading-[1.1] text-white md:text-5xl">
            Three simple steps to your{' '}
            <span className="bg-gradient-to-r from-[#F5C76A] via-[#ff9bb8] to-[#F5C76A] bg-clip-text text-transparent">big celebration</span>
          </h2>
        </div>

        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-14">
          {STEPS.map(({ icon: Icon, title, text }, i) => {
            const last = i === STEPS.length - 1
            return (
              <li key={title} className="relative">
                <div
                  className={cn(
                    'relative flex h-full flex-col text-center shadow-[0_18px_44px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:-translate-y-2',
                    last ? 'bg-gradient-to-br from-[#F5C76A] via-[#E8A83E] to-[#c9953a] text-[#2a0430]' : 'bg-gradient-to-b from-white/[0.17] to-white/[0.07] text-white backdrop-blur-sm',
                  )}
                  style={{ mask: NOTCH, WebkitMask: NOTCH, borderRadius: 22 }}
                >
                  <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-7">
                    <p className={cn('mb-4 text-[11px] font-bold uppercase tracking-[0.3em]', last ? 'text-[#2a0430]/70' : 'text-gold-400')}>Scene {i + 1}</p>
                    <div className={cn('relative mb-5 flex h-16 w-16 items-center justify-center rounded-full', last ? 'bg-[#2a0430] text-gold-400' : 'bg-gold-gradient text-[#2a0430] shadow-gold-glow')}>
                      <Icon size={28} aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold md:text-2xl">{title}</h3>
                    <p className={cn('mt-2 max-w-[17rem] text-sm leading-relaxed', last ? 'text-[#2a0430]/80' : 'text-white/75')}>{text}</p>
                  </div>

                  {/* tear line + stub */}
                  <div className={cn('mx-4 border-t-2 border-dashed', last ? 'border-[#2a0430]/35' : 'border-white/30')} aria-hidden="true" />
                  <div className={cn('flex h-[54px] items-center justify-between px-6 text-[11px] font-bold uppercase tracking-[0.25em]', last ? 'text-[#2a0430]/75' : 'text-white/55')}>
                    <span>Admit one</span>
                    <span aria-hidden="true">No. 0{i + 1}</span>
                  </div>
                </div>

                {/* desktop: a dotted, winding trail from this ticket to the next */}
                {i < STEPS.length - 1 && (
                  <svg aria-hidden="true" viewBox="0 0 56 48" preserveAspectRatio="none" className="absolute left-full top-[34%] z-0 hidden h-12 w-14 overflow-visible md:block">
                    <circle cx="0" cy="24" r="4" fill="#F5C76A" />
                    <path
                      className="hb-trail"
                      d="M0 24 C 14 -6, 42 54, 56 24"
                      fill="none"
                      stroke="#F5C76A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="1 9"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle cx="56" cy="24" r="4" fill="#F5C76A" />
                  </svg>
                )}
                {/* phones: a dotted trail down to the next ticket */}
                {i < STEPS.length - 1 && (
                  <span aria-hidden="true" className="absolute left-1/2 top-full block h-8 -translate-x-1/2 border-l-[3px] border-dotted border-gold-400/70 md:hidden" />
                )}
              </li>
            )
          })}
        </ol>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-16">
          <a
            href={whatsappLink(BOOK_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#1aa851] px-8 py-4 text-base font-extrabold text-white shadow-[0_8px_26px_rgba(37,211,102,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_34px_rgba(37,211,102,0.6)]"
          >
            <WhatsAppIcon size={22} /> Book via WhatsApp
          </a>
          <a
            href={SITE.phone.href}
            className="btn-gold inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-extrabold shadow-gold-glow transition-all hover:-translate-y-0.5 hover:shadow-gold-glow-lg"
          >
            <Phone size={20} /> Book via Call
          </a>
        </div>
      </div>
    </section>
  )
}
