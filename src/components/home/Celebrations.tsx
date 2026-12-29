import { ArrowUpRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { useLanding } from '@/features/landing/LandingProvider'
import type { Celebration } from '@/features/landing/types'
import { useContact } from '@/features/landing/useContact'
import { withName } from '@/lib/utils/withName'
import { repeatToFill } from '@/lib/utils/repeatToFill'

/** cards that fill the widest row */
const MIN_CARDS = 5
const SECONDS_PER_CARD = 12

const EDGE_FADE = 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)'

function Card({ item, index, hidden }: { item: Celebration; index: number; hidden?: boolean }) {
  const { label, image } = item
  const { celebrations, messages } = useLanding()
  const { whatsappLink } = useContact()
  return (
    <li aria-hidden={hidden || undefined} className="mr-3 w-[46vw] shrink-0 sm:w-[34vw] md:mr-5 md:w-[260px] lg:w-[280px]">
      <article className="group h-full rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-white/[0.14] to-white/[0.04] p-2 backdrop-blur-sm transition-all duration-500 hover:border-gold-400/60 hover:shadow-[0_18px_50px_rgba(0,0,0,0.45),0_0_28px_rgba(245,199,106,0.18)] md:p-2.5">
        <header className="flex items-center justify-between gap-2 px-2.5 pb-2.5 pt-2 md:px-3">
          <h3 className="font-display text-base font-bold leading-tight text-white md:text-lg">{label}</h3>
          <span className="font-display text-xs font-semibold tabular-nums text-gold-400/80" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </header>

        <div className="relative aspect-[5/4] overflow-hidden rounded-[1.25rem]">
          {image && <img src={image} alt={hidden ? '' : `${label} celebration`} loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0220]/35 via-transparent to-transparent" />
        </div>

        <a
          href={whatsappLink(withName(messages.celebration, label))}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : undefined}
          className="mt-2.5 flex items-center justify-between gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#1aa851] py-1.5 pl-3.5 pr-1.5 text-[13px] font-bold text-white shadow-[0_6px_18px_rgba(37,211,102,0.3)] transition-all duration-300 hover:shadow-[0_8px_26px_rgba(37,211,102,0.5)] md:text-sm"
        >
          <span className="flex min-w-0 items-center gap-2">
            <WhatsAppIcon size={17} className="shrink-0" />
            <span className="truncate">{withName(celebrations.buttonText, label)}</span>
          </span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#1aa851] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </a>
      </article>
    </li>
  )
}

/** One endless row. The list is shown twice and slid by exactly half its width, so the loop never jumps. */
function MarqueeRow({ items, offset, reverse, label }: { items: readonly Celebration[]; offset: number; reverse?: boolean; label: string }) {
  const row = repeatToFill(items, MIN_CARDS)
  return (
    <div className="overflow-hidden py-3 motion-reduce:overflow-x-auto [&::-webkit-scrollbar]:hidden" style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE, scrollbarWidth: 'none' }}>
      <ul
        aria-label={label}
        className="celeb-track flex w-max hover:[animation-play-state:paused]"
        style={{ animationName: reverse ? 'celebRight' : 'celebLeft', animationDuration: `${row.length * SECONDS_PER_CARD}s` }}
      >
        {[...row, ...row].map((item, n) => (
          <Card key={`${item.id}-${n}`} item={item} index={offset + (n % items.length)} hidden={n >= items.length} />
        ))}
      </ul>
    </div>
  )
}

export function Celebrations() {
  const { celebrations } = useLanding()
  const { items } = celebrations
  if (items.length === 0) return null
  const half = Math.ceil(items.length / 2)
  return (
    <div className="relative overflow-hidden">
      <style>{`
        @keyframes celebLeft  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
        @keyframes celebRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .celeb-track { animation-timing-function: linear; animation-iteration-count: infinite; will-change: transform; }
        @media (prefers-reduced-motion: reduce) { .celeb-track { animation: none !important; } }
      `}</style>
      {/* soft colour glows behind the rows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(520px circle at 12% 18%, rgba(232,121,168,0.16), transparent 70%), radial-gradient(560px circle at 88% 55%, rgba(245,199,106,0.13), transparent 70%), radial-gradient(480px circle at 30% 92%, rgba(139,92,246,0.16), transparent 70%)',
        }}
      />
      <section id="celebrations" className="relative scroll-mt-36 py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-5xl px-4 text-center md:mb-16">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" /> {celebrations.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold leading-[1.1] text-white md:text-5xl">
            {celebrations.title}{' '}
            <span className="bg-gradient-to-r from-[#F5C76A] via-[#ff9bb8] to-[#F5C76A] bg-clip-text text-transparent">{celebrations.titleHighlight}</span>
            <br className="hidden md:block" />{' '}
            {celebrations.titleEnd}
          </h2>
        </div>

        {/* row 1 drifts left, row 2 drifts right; hover pauses both */}
        <div className="mx-auto max-w-7xl space-y-3 px-4 md:space-y-5 md:px-6">
          <MarqueeRow items={items.slice(0, half)} offset={0} label="Celebrations, first row" />
          {items.length > half && <MarqueeRow items={items.slice(half)} offset={half} reverse label="Celebrations, second row" />}
        </div>
      </section>
    </div>
  )
}
