/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_API_BASE_URL: string
}

declare module 'virtual:landing-snapshot' {
  const snapshot: import('./features/landing/types').LandingData
  export default snapshot
}
