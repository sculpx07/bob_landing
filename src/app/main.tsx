import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initAttribution } from '@/features/enquiry/attribution'
import { App } from './App'
import '@/styles/globals.css'

initAttribution()

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
