import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { config } from '@/lib/config'

interface SeoProps {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  noindex?: boolean
}

export function Seo({ title, description, canonical, ogImage, noindex }: SeoProps) {
  const fullTitle = title.includes('BOB Talkies') ? title : `${title} | BOB Talkies`
  const { pathname } = useLocation()
  const path = canonical ?? (pathname.replace(/\/+$/, '') || '/')
  const url = `${config.siteUrl}${path}`
  const image = ogImage || `${config.siteUrl}/logo.png`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="BOB Talkies" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
