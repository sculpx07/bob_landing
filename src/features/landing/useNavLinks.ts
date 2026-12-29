import { useLanding } from './LandingProvider'

/** The menu links (header and footer), each to a section of the page. A link without a label is left out. */
export function useNavLinks() {
  const { nav } = useLanding()
  return [
    { label: nav.theatres, href: '#theatres' },
    { label: nav.celebrations, href: '#celebrations' },
    { label: nav.steps, href: '#how-it-works' },
  ].filter((link) => link.label)
}
