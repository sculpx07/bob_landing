import { lazy, Suspense } from 'react'
import { createBrowserRouter, Outlet } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFab } from '@/components/layout/WhatsAppFab'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { ErrorBoundary } from './error-boundary'

const lazy_ = (factory: () => Promise<{ default: React.ComponentType }>) => {
  const C = lazy(factory)
  return () => (
    <Suspense fallback={<div className="min-h-screen bg-[#2a0430]" />}>
      <C />
    </Suspense>
  )
}

const Home = lazy_(() => import('@/pages/home/HomePage'))
const NotFound = lazy_(() => import('@/pages/not-found/NotFoundPage'))

function RootLayout() {
  return (
    <ErrorBoundary>
      <div className="relative isolate">
        <Header />
        <Outlet />
        <Footer />
        <WhatsAppFab />
        <ScrollToTop />
      </div>
    </ErrorBoundary>
  )
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
