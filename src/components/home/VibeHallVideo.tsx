import { Section } from '@/components/layout/PageShell'
import { VideoLightbox } from '@/components/ui/VideoLightbox'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { MESSAGES } from '@/content/messages'
import { useLanding } from '@/features/landing/LandingProvider'
import { useContact } from '@/features/landing/useContact'
import builtInVideo from '@/assets/vibe_vdio.mp4'

const FADE = 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)'

// soft bokeh light discs (echoing the party lights); each one fades out inside its own radius, so nothing is ever cut
const BOKEH = [
  'radial-gradient(circle 120px at 8% 20%, rgba(52,211,153,0.22) 0%, rgba(52,211,153,0.1) 55%, transparent 100%)',
  'radial-gradient(circle 70px at 20% 78%, rgba(245,199,106,0.2) 0%, rgba(245,199,106,0.09) 55%, transparent 100%)',
  'radial-gradient(circle 150px at 38% 44%, rgba(232,121,168,0.14) 0%, rgba(232,121,168,0.07) 55%, transparent 100%)',
  'radial-gradient(circle 90px at 55% 12%, rgba(245,199,106,0.16) 0%, rgba(245,199,106,0.08) 55%, transparent 100%)',
  'radial-gradient(circle 140px at 70% 82%, rgba(52,211,153,0.17) 0%, rgba(52,211,153,0.08) 55%, transparent 100%)',
  'radial-gradient(circle 85px at 82% 26%, rgba(232,121,168,0.2) 0%, rgba(232,121,168,0.09) 55%, transparent 100%)',
  'radial-gradient(circle 120px at 94% 64%, rgba(245,199,106,0.16) 0%, rgba(245,199,106,0.07) 55%, transparent 100%)',
].join(', ')

/** Decorative backdrop (CSS only): bokeh lights, a fine dot grid, a film-strip stripe and thin gold rings. */
function Pattern() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: BOKEH, maskImage: FADE, WebkitMaskImage: FADE }} />
      {/* fine dot grid */}
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage: 'radial-gradient(rgba(245,199,106,0.28) 1.2px, transparent 1.4px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)',
        }}
      />
      {/* diagonal film-strip stripe */}
      <div
        className="absolute -left-10 top-1/2 h-14 w-[140%] -translate-y-1/2 -rotate-[8deg] opacity-[0.07]"
        style={{
          backgroundColor: '#f5c76a',
          maskImage: 'repeating-linear-gradient(90deg, transparent 0 14px, black 14px 30px)',
          WebkitMaskImage: 'repeating-linear-gradient(90deg, transparent 0 14px, black 14px 30px)',
        }}
      />
      {/* thin gold rings */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#f5c76a]/20" />
      <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#34d399]/20" />
      <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-[#e879a8]/20" />
    </div>
  )
}

export function VibeHallVideo() {
  const { vibeHall } = useLanding()
  const { whatsappLink } = useContact()
  const video = vibeHall.video || builtInVideo
  return (
    <div className="relative overflow-hidden">
      <Pattern />
      <Section id="vibe-hall" className="relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Video: autoplays muted on a loop; click to watch it large */}
        <div className="relative overflow-hidden rounded-3xl min-h-[300px] md:min-h-[380px]">
          <video src={video} className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3d0a24]/80 via-[#3d0a24]/20 to-transparent" />
          <div className="absolute bottom-5 left-5 flex items-center gap-2">
            {vibeHall.badge && <span className="rounded-full px-3 py-1.5 text-xs font-black" style={{ background: 'rgba(52,211,153,0.2)', border: '1px solid rgba(52,211,153,0.4)', color: '#34d399' }}>
              {vibeHall.badge}
            </span>}
            {vibeHall.badgeNote && <span className="rounded-full px-3 py-1.5 text-xs font-bold text-white/70" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
              {vibeHall.badgeNote}
            </span>}
          </div>
          <VideoLightbox src={video} title={`${vibeHall.eyebrow || 'Vibe Hall'} in action`} />
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center">
          <p className="font-cursive text-2xl md:text-3xl text-[#c9933a] mb-2">{vibeHall.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            {vibeHall.title}<br />
            <span className="text-[#34d399]">{vibeHall.titleHighlight}</span><br />
            {vibeHall.titleEnd}
          </h2>
          <p className="text-white/70 text-sm md:text-base leading-relaxed mb-6 max-w-md">
            {vibeHall.text}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {vibeHall.specs.map((spec) => (
              <span key={spec} className="rounded-full px-3 py-1 text-xs font-semibold text-[#34d399]/80" style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)' }}>
                {spec}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappLink(MESSAGES.vibeHall)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-black text-[#3d0a24] transition-all hover:brightness-110 hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#c9a84c,#eed98a 50%,#c9a84c)' }}
            >
              <WhatsAppIcon size={16} /> Book via WhatsApp
            </a>
            <a
              href={whatsappLink(MESSAGES.vibeHallGroup)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white/80 hover:bg-white/10 transition-colors"
            >
              <WhatsAppIcon size={14} /> Enquire for Group Events
            </a>
          </div>
        </div>
      </div>
      </Section>
    </div>
  )
}
