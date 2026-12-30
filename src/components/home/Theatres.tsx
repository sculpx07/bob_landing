import { ArrowRight, MapPin, Monitor, Sparkles, Users, Volume2 } from 'lucide-react'
import { useLanding } from '@/features/landing/LandingProvider'
import { useContact } from '@/features/landing/useContact'
import { withName } from '@/lib/utils/withName'
import { Slideshow } from '@/components/home/Slideshow'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'

// sparkle dots scattered along each wave (deterministic so they never jump between renders)
const dots = (n: number, seed: number, x0: number, x1: number, y: (t: number) => number, spread: number) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i * 0.61803 + seed) % 1
    return { x: x0 + t * (x1 - x0), y: y(t) + (((i * 37 + seed * 100) % 100) / 100 - 0.4) * spread, r: 0.7 + (((i * 7) % 10) / 10) * 1.5, d: ((i * 13) % 30) / 10 }
  })
const TL_DOTS = dots(34, 0.11, 0, 360, (t) => 150 - t * 120, 40)
const BR_DOTS = dots(34, 0.37, 0, 380, (t) => 120 - t * 95, 44)
const WAVE = 'M0 150 C 90 148 190 112 260 66 C 310 33 350 12 400 2'

function GoldWave({ className, sparks, flip }: { className: string; sparks: typeof TL_DOTS; flip?: boolean }) {
  const gradId = flip ? 'ft-wave-br' : 'ft-wave-tl'
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 400 180" className={className} style={{ transform: flip ? 'scale(-1,-1)' : undefined }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E8A83E" stopOpacity="0" />
          <stop offset="0.35" stopColor="#E8A83E" />
          <stop offset="0.7" stopColor="#FFE3A0" />
          <stop offset="1" stopColor="#F5C76A" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g className="ft-wave-glow" style={{ filter: 'drop-shadow(0 0 5px rgba(245,199,106,0.85)) drop-shadow(0 0 14px rgba(232,168,62,0.5))' }}>
        <path d={WAVE} fill="none" stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" />
        <path d={WAVE} fill="none" stroke="#FFE9B8" strokeOpacity="0.55" strokeWidth="0.8" strokeLinecap="round" transform="translate(0 3)" />
      </g>
      <g fill="#FFE3A0" style={{ filter: 'drop-shadow(0 0 3px rgba(255,214,130,0.9))' }}>
        {sparks.map((c, i) => (
          <circle key={i} className="ft-spark" cx={c.x} cy={c.y} r={c.r} style={{ animationDelay: `${c.d}s` }} />
        ))}
      </g>
    </svg>
  )
}

export function Theatres() {
  const { buttons, messages, theatres } = useLanding()
  const { whatsappLink, address, city, mapUrl } = useContact()
  // the last two parts of the address without the PIN code, e.g. "Kukatpally, Hyderabad"
  const location = address.split(/[,\n]/).map((part) => part.replace(/\b\d{6}\b/, '').trim()).filter(Boolean).slice(-2).join(', ') || city
  if (theatres.items.length === 0) return null
  return (
    <section id="theatres" className="relative scroll-mt-36 overflow-hidden py-14 md:py-20" aria-labelledby="featured-theatres-heading">
      <style>{`
        @keyframes ftGlow { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } }
        @keyframes ftSpark { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
        .ft-wave-glow { animation: ftGlow 4.5s ease-in-out infinite; }
        .ft-spark { animation: ftSpark 3s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ft-wave-glow, .ft-spark { animation: none; } }
      `}</style>
      {/* decorative golden waves: top-left and bottom-right, behind the content */}
      <GoldWave className="pointer-events-none absolute left-0 top-0 z-0 h-auto w-[200px] sm:w-[280px] lg:w-[400px]" sparks={TL_DOTS} />
      <GoldWave className="pointer-events-none absolute bottom-0 right-0 z-0 h-auto w-[200px] sm:w-[280px] lg:w-[400px]" sparks={BR_DOTS} flip />

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center">
          <h2 id="featured-theatres-heading" className="font-display text-3xl font-black leading-[1.08] tracking-tight text-white md:text-5xl">
            {theatres.title}{' '}
            <span className="bg-gradient-to-r from-[#F5C76A] via-[#E8A83E] to-[#F5C76A] bg-clip-text text-transparent">{theatres.titleHighlight}</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">
            {theatres.subtitle}
          </p>
        </div>

        {/* One theatre per row, photo and copy swapping sides; each row glows in its theme colour */}
        <ul className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-24">
          {theatres.items.map((t, i) => {
            const { theme } = t
            const accent = theme.color
            const flip = i % 2 === 1
            const specs = [
              { icon: Monitor, label: 'Screen size', value: t.screenSize },
              { icon: Sparkles, label: 'Resolution', value: t.resolution },
              { icon: Volume2, label: 'Sound system', value: t.soundSystem },
            ].filter((spec) => spec.value)
            const images = t.images?.length ? t.images : [t.image].filter(Boolean)
            return (
              <li key={t.id} className="group relative grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-0">
                {/* soft colour wash behind the row */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-y-16 w-3/4 ${flip ? 'right-[-10%]' : 'left-[-10%]'}`}
                  style={{ background: `radial-gradient(closest-side, ${accent}38, transparent)` }}
                />

                <div className={`relative md:col-span-7 md:row-start-1 ${flip ? 'md:col-start-6' : 'md:col-start-1'}`}>
                  {/* offset outline frame */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 translate-y-3 rounded-[2rem] border transition-transform duration-500 ${flip ? 'translate-x-3 group-hover:translate-x-5' : '-translate-x-3 group-hover:-translate-x-5'} group-hover:translate-y-5`}
                    style={{ borderColor: `${accent}80` }}
                  />
                  <div
                    className="relative aspect-[16/10] overflow-hidden rounded-[2rem]"
                    style={{ boxShadow: `0 30px 70px rgba(0,0,0,0.55), 0 0 45px ${accent}40` }}
                  >
                    <Slideshow images={images} alt={`${t.name} private theatre`} coveredSide={flip ? 'left' : 'right'} />
                  </div>
                </div>

                {/* glass panel that overlaps the photo on desktop */}
                <div
                  className={`relative z-10 overflow-hidden rounded-3xl border border-white/15 p-6 backdrop-blur-xl md:col-span-6 md:row-start-1 md:p-9 ${flip ? 'md:col-start-1' : 'md:col-start-7'}`}
                  style={{
                    background: `linear-gradient(145deg, ${accent}26 0%, rgba(26,2,32,0.9) 45%, rgba(13,0,16,0.94) 100%)`,
                    boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
                  }}
                >
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-2 font-display text-7xl font-black text-transparent md:text-8xl"
                    style={{ WebkitTextStroke: `1px ${accent}55` }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {theme.name && (
                    <p className="relative max-w-[75%] text-xs font-bold uppercase tracking-[0.18em]" style={{ color: accent }}>
                      {theme.emoji} {theme.name}
                    </p>
                  )}
                  <h3 className="relative mt-3 font-display text-4xl font-black leading-tight text-white md:text-5xl">{t.name}</h3>
                  <div aria-hidden="true" className="mt-4 h-1 w-16 rounded-full transition-all duration-500 group-hover:w-28" style={{ background: accent }} />

                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ background: `${accent}22`, border: `1px solid ${accent}55` }}>
                      <Users size={18} style={{ color: accent }} aria-hidden="true" />
                    </span>
                    <p className="text-white/60">
                      <span className="mr-2 font-display text-2xl font-black text-white">{t.guestsMin}–{t.guestsMax}</span>
                      {theatres.guestsLabel}
                    </p>
                  </div>

                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {specs.map(({ icon: Icon, label, value }) => (
                      <li key={label} title={label} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white/85">
                        <Icon size={16} style={{ color: accent }} aria-hidden="true" />
                        <span className="sr-only">{label}: </span>
                        {value}
                      </li>
                    ))}
                    {location && (
                      <li>
                        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white/85 transition-colors hover:bg-white/15">
                          <MapPin size={16} style={{ color: accent }} aria-hidden="true" />
                          {location}
                        </a>
                      </li>
                    )}
                  </ul>

                  <a
                    href={whatsappLink(withName(messages.theatre, t.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${buttons.whatsapp}: ${t.name}`}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-base font-black text-[#3d0a24] transition-all duration-300 hover:scale-105 hover:brightness-110 sm:w-auto"
                    style={{ background: 'linear-gradient(135deg,#c9a84c,#eed98a 50%,#c9a84c)', boxShadow: '0 8px 26px rgba(201,168,76,0.35)' }}
                  >
                    <WhatsAppIcon size={20} /> {buttons.whatsapp}
                  </a>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-16 text-center">
          <a
            href={whatsappLink(messages.allTheatres)}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-base font-bold text-white shadow-[0_0_26px_rgba(245,199,106,0.35)] ring-1 ring-[#F5C76A]/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(245,199,106,0.55)]"
            style={{ background: 'linear-gradient(120deg, #E8A83E 0%, #C1604A 48%, #87004F 100%)' }}
          >
            {theatres.buttonText} <ArrowRight size={16} className="transition-transform duration-300 group-hover/cta:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
