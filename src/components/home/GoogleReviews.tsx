import { ArrowUpRight, Star } from 'lucide-react'
import { GoogleIcon } from '@/components/icons/GoogleIcon'
import { useLanding } from '@/features/landing/LandingProvider'
import type { GoogleReview } from '@/features/landing/types'
import { repeatToFill } from '@/lib/utils/repeatToFill'

const EDGE_FADE = 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)'
/** cards that fill the widest row */
const MIN_CARDS = 4
const SECONDS_PER_CARD = 10
const AVATAR_COLORS = ['#a78bfa', '#ff7aa8', '#F5C76A', '#34d399', '#60a5fa', '#fb923c']

function ReviewCard({ review, index, hidden }: { review: GoogleReview; index: number; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className="mr-4 w-[82vw] shrink-0 sm:w-[340px] md:mr-5 md:w-[360px]">
      <figure className="flex h-full flex-col rounded-[1.5rem] border border-white/15 bg-gradient-to-b from-white/[0.14] to-white/[0.04] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-gold-400/50 md:p-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full font-display text-lg font-bold text-[#2a0430]"
            style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
          >
            {review.authorName[0]}
            {review.authorPhotoUrl && (
              // Google's photo over the initial; the initial stays when the photo does not load
              <img src={review.authorPhotoUrl} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.hidden = true }} className="absolute inset-0 h-full w-full object-cover" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <figcaption className="truncate font-semibold text-white">
              {review.authorUrl ? (
                <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} className="hover:underline">{review.authorName}</a>
              ) : review.authorName}
            </figcaption>
            <p className="truncate text-xs text-white/55">{review.relativeTime}</p>
          </div>
          <GoogleIcon size={22} />
        </div>

        <div className="mt-4 flex gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} size={16} className={n <= review.rating ? 'fill-[#FBBC05] text-[#FBBC05]' : 'text-white/25'} />
          ))}
        </div>

        <blockquote className="mt-3 line-clamp-6 text-[15px] leading-relaxed text-white/85">{review.text}</blockquote>
      </figure>
    </li>
  )
}

/** "G  4.9  ★★★★★  847 Google reviews"; a link to the Google reviews when its address is known. */
function RatingBadge() {
  const { rating, count, url } = useLanding().reviews
  if (!rating) return null
  const label = `Rated ${rating.toFixed(1)} out of 5${count ? ` from ${count} Google reviews` : ''}`
  const body = (
    <>
      <GoogleIcon size={20} />
      <span className="text-base font-extrabold text-white">{rating.toFixed(1)}</span>
      <span className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={15} className={n <= Math.round(rating) ? 'fill-[#FBBC05] text-[#FBBC05]' : 'text-white/30'} />
        ))}
      </span>
      {count > 0 && <span className="text-sm font-medium text-white/80">{count.toLocaleString('en-IN')} Google reviews</span>}
    </>
  )
  const cls = 'mb-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 backdrop-blur-sm'
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${cls} transition-colors hover:bg-white/20`}>{body}</a>
  ) : (
    <p role="img" aria-label={label} className={cls}>{body}</p>
  )
}

export function GoogleReviews() {
  const { reviews } = useLanding()
  if (reviews.items.length === 0) return null
  const row = repeatToFill(reviews.items, MIN_CARDS)
  return (
    <section id="reviews" className="relative scroll-mt-36 overflow-hidden py-16 md:py-24" aria-labelledby="reviews-heading">
      <style>{`
        @keyframes reviewsLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .reviews-track { animation: reviewsLeft linear infinite; will-change: transform; }
        .reviews-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .reviews-track { animation: none; } }
      `}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(520px circle at 85% 20%, rgba(251,188,5,0.10), transparent 70%), radial-gradient(520px circle at 10% 80%, rgba(139,92,246,0.14), transparent 70%)' }} />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <RatingBadge />
          <h2 id="reviews-heading" className="font-display text-3xl font-bold leading-[1.1] text-white md:text-5xl">
            {reviews.title}{' '}
            <span className="bg-gradient-to-r from-[#F5C76A] via-[#ff9bb8] to-[#F5C76A] bg-clip-text text-transparent">{reviews.titleHighlight}</span>
          </h2>
        </div>

        {/* endless row: the list is shown twice and slid by half its width so the loop never jumps; hover pauses */}
        <div className="overflow-hidden py-3 motion-reduce:overflow-x-auto" style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE, scrollbarWidth: 'none' }}>
          <ul aria-label="Google reviews" className="reviews-track flex w-max" style={{ animationDuration: `${row.length * SECONDS_PER_CARD}s` }}>
            {[...row, ...row].map((r, n) => (
              <ReviewCard key={`${r.id}-${n}`} review={r} index={n % reviews.items.length} hidden={n >= reviews.items.length} />
            ))}
          </ul>
        </div>

        {reviews.url && (
          <div className="mt-10 text-center">
            <a
              href={reviews.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              <GoogleIcon size={18} /> See all reviews on Google <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
