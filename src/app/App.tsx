import { RouterProvider } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { LandingProvider } from '@/features/landing/LandingProvider'
import { router } from './router'

export function App() {
  return (
    <HelmetProvider>
      <LandingProvider>
        <RouterProvider router={router} />
      </LandingProvider>
    </HelmetProvider>
  )
}
