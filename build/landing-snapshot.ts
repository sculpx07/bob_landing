import { loadEnv, type Plugin } from 'vite'

/*
 * Reads the page's content from the BOB Talkies API once, when the site is built (or the dev server
 * starts), and builds it in as `virtual:landing-snapshot`. Visitors therefore see the page at once,
 * even while the API is down; the running page then loads the current content (LandingProvider.tsx).
 *
 * A failed read stops the build, so a page without content is never deployed: the host keeps the
 * version that is live.
 */

const ID = 'virtual:landing-snapshot'
const RESOLVED = `\0${ID}`
const TIMEOUT_MS = 20_000
/** Parts added after the first release: an API that does not send them yet is too old for this page. */
const NEWEST_PARTS = ['branding', 'nav', 'buttons', 'messages', 'form', 'popup']

interface Snapshot {
  seo: { title: string; description: string }
  reviews: { items: unknown[] }
}

async function readSnapshot(apiUrl: string | undefined): Promise<Snapshot> {
  if (!apiUrl) throw new Error('VITE_API_BASE_URL is not set (see .env.example)')
  const url = `${apiUrl.replace(/\/+$/, '')}/landing`
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = (await res.json()) as Snapshot
    const missing = NEWEST_PARTS.filter((part) => !(part in data))
    if (missing.length) throw new Error(`the reply has no ${missing.join(', ')}; deploy bob-admin first`)
    // Google does not allow its reviews to be stored: the browser always loads them live
    return { ...data, reviews: { ...data.reviews, items: [] } }
  } catch (err) {
    throw new Error(`Could not read the landing page content from ${url}: ${(err as Error).message}`, { cause: err })
  }
}

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

export function landingSnapshot(): Plugin {
  let apiUrl: string | undefined
  let snapshot: Promise<Snapshot> | undefined
  const read = () => (snapshot ??= readSnapshot(apiUrl))

  return {
    name: 'landing-snapshot',
    configResolved(config) {
      apiUrl = loadEnv(config.mode, config.envDir || config.root).VITE_API_BASE_URL
    },
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    async load(id) {
      return id === RESOLVED ? `export default ${JSON.stringify(await read())}` : undefined
    },
    // the title and description of index.html, for link previews that do not run JavaScript
    async transformIndexHtml(html) {
      const { seo } = await read()
      return html.replace('%LANDING_TITLE%', () => escapeHtml(seo.title)).replace('%LANDING_DESCRIPTION%', () => escapeHtml(seo.description))
    },
  }
}
