import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

const DELAY_MS = 3500

/**
 * Crossfades through a theatre's photos, one every few seconds, while it is on screen. Each photo is shown
 * whole, with a blurred copy behind it. On desktop it keeps clear of the side the details panel covers.
 */
export function Slideshow({ images, alt, coveredSide }: { images: readonly string[]; alt: string; coveredSide: 'left' | 'right' }) {
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box)
  const [step, setStep] = useState(0)
  const [reached, setReached] = useState(0)
  // the admin can remove photos while the page is open
  const active = step < images.length ? step : 0

  const show = (i: number) => {
    setStep(i)
    setReached((r) => Math.max(r, i))
  }

  // restarts on every change, so a tapped photo also gets its full time; none if reduced motion is on
  useEffect(() => {
    if (!inView || images.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => show((active + 1) % images.length), DELAY_MS)
    return () => clearTimeout(t)
  }, [active, images.length, inView])

  return (
    <div ref={box} className="absolute inset-0">
      {images.map((src, i) =>
        // a photo is downloaded only just before its turn
        i > reached + 1 ? null : (
          <div key={`${i}-${src}`} aria-hidden={i !== active} className={cn('absolute inset-0 transition-opacity duration-1000', i === active ? 'opacity-100' : 'opacity-0')}>
            <img src={src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
            <img
              src={src}
              alt={`${alt}, photo ${i + 1} of ${images.length}`}
              loading="lazy"
              className={cn('absolute inset-y-0 h-full w-full object-contain md:w-[85.7%]', coveredSide === 'right' ? 'left-0' : 'right-0')}
            />
          </div>
        ),
      )}
      {images.length > 1 && (
        <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2">
          {images.map((src, i) => (
            <button
              key={`${i}-${src}`}
              type="button"
              onClick={() => show(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === active}
              className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80')}
            />
          ))}
        </div>
      )}
    </div>
  )
}
