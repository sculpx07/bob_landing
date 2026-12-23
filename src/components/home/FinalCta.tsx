import { CalendarDays, Moon, Phone, Sun } from 'lucide-react'
import { Section } from '@/components/layout/PageShell'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { BOOK_MESSAGE, SITE, whatsappLink } from '@/content/site'
import { LOGO_URL } from '@/lib/brand'
import { SlideToBook } from '@/components/home/SlideToBook'

const BULBS = 22

// velvet folds: alternating light/dark vertical stripes
const VELVET =
  'repeating-linear-gradient(90deg, #5a0d3a 0px, #7d1450 14px, #4a0a31 28px, #6b1146 40px)'

/** A curtain pulled to one side with a tie-back, drawn with CSS only. */
function Curtain({ side }: { side: 'left' | 'right' }) {
  const left = side === 'left'
  return (
    <div
      aria-hidden="true"
      className={`absolute top-0 bottom-0 z-[1] w-[26%] sm:w-[20%] ${left ? 'left-0' : 'right-0'}`}
      style={{
        background: `${VELVET}, #5a0d3a`,
        clipPath: left
          ? 'polygon(0 0, 100% 0, 78% 30%, 66% 56%, 76% 80%, 100% 100%, 0 100%)'
          : 'polygon(0 0, 100% 0, 100% 100%, 24% 100%, 34% 80%, 22% 56%, 22% 30%)',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.45)',
      }}
    >
      {/* soft shade so the folds read as cloth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/35" />
      {/* gold tie-back */}
      <span
        className={`absolute top-[52%] h-3 w-[70%] -rotate-6 rounded-full bg-gradient-to-r from-[#C9953A] via-[#F5C76A] to-[#C9953A] shadow-[0_2px_6px_rgba(0,0,0,0.5)] ${left ? 'left-0' : 'right-0'}`}
      />
    </div>
  )
}

export function FinalCta() {
  return (
    <Section>
      <style>{`
        @keyframes ctaBeam { 0%, 100% { transform: rotate(var(--r)) scaleY(1); opacity: .22; } 50% { transform: rotate(calc(var(--r) * -0.6)) scaleY(1.06); opacity: .34; } }
        @keyframes ctaBulb { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
        @keyframes ctaSpark { 0%, 100% { opacity: .2; transform: scale(.8) rotate(0); } 50% { opacity: .9; transform: scale(1.15) rotate(20deg); } }
        .cta-beam { animation: ctaBeam 7s ease-in-out infinite; }
        .cta-bulb { animation: ctaBulb 1.6s ease-in-out infinite; }
        @keyframes ctaFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        .cta-spark { animation: ctaSpark 3.4s ease-in-out infinite; }
        .cta-float { animation: ctaFloat 4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .cta-beam, .cta-bulb, .cta-spark, .cta-float { animation: none; } }
      `}</style>

      <div
        className="relative isolate overflow-hidden rounded-[2rem] border border-gold-400/50 shadow-[0_30px_80px_rgba(0,0,0,0.55),0_0_40px_rgba(245,199,106,0.15)]"
        style={{ background: 'radial-gradient(ellipse 70% 90% at 50% 0%, #5b1a63 0%, #2a0430 62%, #1a0220 100%)' }}
      >
        {/* spotlight beams from the top */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <div className="cta-beam absolute -top-6 left-[28%] h-[130%] w-[22%] origin-top bg-gradient-to-b from-white/70 to-transparent [--r:14deg]" style={{ clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)', mixBlendMode: 'screen' }} />
          <div className="cta-beam absolute -top-6 right-[28%] h-[130%] w-[22%] origin-top bg-gradient-to-b from-[#F5C76A]/80 to-transparent [--r:-14deg]" style={{ clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)', mixBlendMode: 'screen', animationDelay: '-3s' }} />
        </div>

        {/* sparkles */}
        {[
          ['left-[24%] top-[26%]', '0s', 16],
          ['right-[22%] top-[34%]', '1.2s', 20],
          ['left-[34%] bottom-[22%]', '2.1s', 14],
          ['right-[30%] bottom-[18%]', '0.6s', 18],
        ].map(([pos, delay, size]) => (
          <span key={pos as string} aria-hidden="true" className={`cta-spark pointer-events-none absolute z-[2] text-[#F5C76A] ${pos}`} style={{ animationDelay: delay as string, fontSize: size as number }}>✦</span>
        ))}

        <Curtain side="left" />
        <Curtain side="right" />

        {/* valance: gold bar with a scalloped edge */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 z-[3]">
          <div className="h-3 bg-gradient-to-b from-[#F5C76A] to-[#C9953A]" />
          <div className="h-4" style={{ background: 'radial-gradient(circle at 50% 0, #C9953A 0 15px, transparent 16px) 0 0 / 34px 100% repeat-x' }} />
        </div>

        {/* content */}
        <div className="relative z-[4] mx-auto flex max-w-3xl flex-col items-center px-6 pb-16 pt-20 text-center sm:px-10 md:pb-20 md:pt-24">
          <img
            src={LOGO_URL}
            alt="BOB Talkies"
            width={160}
            height={160}
            loading="lazy"
            className="cta-float mb-4 h-24 w-auto drop-shadow-[0_0_22px_rgba(245,199,106,0.55)] md:h-32"
          />
          <p className="mb-5 inline-flex items-center gap-2 rounded-md border-2 border-[#F5C76A] bg-[#2a0430]/80 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.35em] text-[#F5C76A] shadow-[0_0_18px_rgba(245,199,106,0.45)]">
            ★ Now booking ★
          </p>
          <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-white md:text-5xl">
            Ready to make it a{' '}
            <span className="bg-gradient-to-r from-[#F5C76A] via-[#ff9bb8] to-[#F5C76A] bg-clip-text text-transparent">celebration to remember?</span>
          </h2>
          <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
            Weekend slots fill up fast. Pick your date and time and we will take care of the rest.
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2.5" aria-label="Slots">
            {[
              [Sun, 'Day slots'],
              [Moon, 'Night slots'],
              [CalendarDays, 'Weekends fill fast'],
            ].map(([Icon, text]) => {
              const I = Icon as typeof Sun
              return (
                <li key={text as string} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur">
                  <I size={16} className="text-[#F5C76A]" aria-hidden="true" /> {text as string}
                </li>
              )
            })}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(BOOK_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#1aa851] px-9 py-4 text-lg font-extrabold text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(37,211,102,0.65)]"
            >
              <WhatsAppIcon size={24} /> Book via WhatsApp
            </a>
            <a
              href={SITE.phone.href}
              className="btn-gold inline-flex items-center justify-center gap-2.5 rounded-full px-9 py-4 text-lg font-extrabold shadow-gold-glow transition-all hover:-translate-y-1 hover:shadow-gold-glow-lg"
            >
              <Phone size={22} /> Book via Call
            </a>
          </div>

          <SlideToBook />
        </div>

        {/* marquee bulbs along the bottom edge */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[4] flex justify-between gap-1 px-5 pb-3 sm:px-8">
          {Array.from({ length: BULBS }, (_, i) => (
            <span
              key={i}
              className="cta-bulb h-2 w-2 rounded-full bg-[#FFE3A0] shadow-[0_0_10px_3px_rgba(245,199,106,0.8)]"
              style={{ animationDelay: `${(i % 2) * 0.8}s` }}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
