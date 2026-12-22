import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Back to the top on page change, except when the address names a section (#faq). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
