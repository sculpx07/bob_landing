import { config } from '@/lib/config'
import type { LandingData } from './types'

/** Pictures the API resizes come as a path under it ("/images/640?src=..."); others are full addresses. */
const mediaUrl = (url: string) => (url.startsWith('/images/') ? `${config.apiBaseUrl}${url}` : url)

const withImages = <T extends { image: string }>(items: T[]) => items.map((item) => ({ ...item, image: mediaUrl(item.image) }))

export const toLandingData = (data: LandingData): LandingData => ({
  ...data,
  theatres: { ...data.theatres, items: withImages(data.theatres.items).map((t) => ({ ...t, images: t.images?.map(mediaUrl) })) },
  celebrations: { ...data.celebrations, items: withImages(data.celebrations.items) },
})

export async function fetchLanding(signal: AbortSignal): Promise<LandingData> {
  const res = await fetch(`${config.apiBaseUrl}/landing`, { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return toLandingData(await res.json())
}
