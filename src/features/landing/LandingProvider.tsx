import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import snapshot from 'virtual:landing-snapshot'
import { fetchLanding, toLandingData } from './api'
import type { LandingData } from './types'

const LandingContext = createContext<LandingData | null>(null)

const initial = toLandingData(snapshot)

/** The page's content: what was built in at first, then the current content from the API. */
export function LandingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(initial)

  useEffect(() => {
    const controller = new AbortController()
    fetchLanding(controller.signal)
      .then(setData)
      .catch((err: unknown) => {
        if (!controller.signal.aborted) console.error('Could not refresh the page content:', err)
      })
    return () => controller.abort()
  }, [])

  return <LandingContext.Provider value={data}>{children}</LandingContext.Provider>
}

export function useLanding(): LandingData {
  const data = useContext(LandingContext)
  if (!data) throw new Error('useLanding must be used inside LandingProvider')
  return data
}
