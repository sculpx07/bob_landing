import { CalendarDays, Film, PartyPopper, type LucideIcon } from 'lucide-react'

/**
 * The five private theatres. `guests` is the [min, max] party size, hidden when missing.
 * TODO: Cosmos has no guest range yet. Delight (2–4) is from a bob-talkies test file, so confirm it.
 */
export const THEATRES: readonly { id: string; name: string; image: string; guests?: readonly [number, number] }[] = [
  { id: 'heavens', name: 'Heavens', image: '/Images/Theatres/heavens.webp', guests: [4, 10] },
  { id: 'filmdom', name: 'Filmdom', image: '/Images/Theatres/filmdom.webp', guests: [6, 13] },
  { id: 'delight', name: 'Delight', image: '/Images/Theatres/delight.webp', guests: [2, 4] },
  { id: 'cosmos', name: 'Cosmos', image: '/Images/Theatres/cosmos.webp' },
  { id: 'vibe-hall', name: 'Vibe Hall', image: '/Images/Theatres/vibe-hall.webp', guests: [20, 40] },
]

// celebration photos live in src/assets/celebrations (imported, so builds hash them and the dev server serves them on demand)
const photos = import.meta.glob('../assets/celebrations/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const photo = (slug: string) => photos[`../assets/celebrations/${slug}.webp`]

export const CELEBRATIONS = [
  { id: 'birthday', label: 'Birthday', image: photo('birthday') },
  { id: 'anniversary', label: 'Anniversary', image: photo('anniversary') },
  { id: 'bride-to-be', label: 'Bride to Be', image: photo('bride-to-be') },
  { id: 'proposal', label: 'Proposal', image: photo('proposal') },
  { id: 'date-night', label: 'Date Night', image: photo('date-night') },
  { id: 'first-birthday', label: '1st Birthday', image: photo('first-birthday') },
  { id: 'half-saree', label: 'Half Saree', image: photo('half-saree') },
  { id: 'mom-to-be', label: 'Mom to Be', image: photo('mom-to-be') },
  { id: 'baby-shower', label: 'Baby Shower', image: photo('baby-shower') },
  { id: 'kids-birthday', label: 'Kids Birthday', image: photo('kids-birthday') },
  { id: 'family-gathering', label: 'Family Gathering', image: photo('family-gathering') },
  { id: 'grand-gathering', label: 'Grand Gathering', image: photo('grand-gathering') },
] as const

export const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Film, title: 'Pick your theatre', text: 'Choose the room that fits your group and the occasion.' },
  { icon: CalendarDays, title: 'Choose your slot', text: 'Select a date and time, then add decoration, cake or extras.' },
  { icon: PartyPopper, title: 'Celebrate', text: 'Walk in to a ready room and enjoy your private show.' },
]

export const EVENT_TYPES = [
  'Birthday',
  'Anniversary',
  'Proposal',
  'Date Night',
  'Baby Shower',
  'Bride-to-be',
  'Sports Night',
  'Movie Night',
  'Other',
] as const
