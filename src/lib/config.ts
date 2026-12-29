export const config = {
  siteUrl: import.meta.env.VITE_SITE_URL ?? 'https://bobtalkies.com',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL.replace(/\/+$/, ''),
} as const
