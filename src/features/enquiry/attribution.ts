/*
 * Where a visitor came from (UTMs, ad click ids, referrer), kept in this browser and sent with an
 * enquiry. Same shape and storage keys as the main website (bob-talkies src/features/tracking/attribution.ts).
 *   first: how they first found BOB Talkies, never overwritten
 *   last:  the latest identifiable source; a plain direct visit does not replace it
 */

const FIRST_KEY = 'bob_utm_first'
const LAST_KEY = 'bob_utm_last'

interface Touch {
  channel: 'campaign' | 'organic' | 'referral' | 'direct'
  source?: string
  medium?: string
  campaign?: string
  term?: string
  content?: string
  gclid?: string
  gbraid?: string
  wbraid?: string
  fbclid?: string
  referrer?: string
  landingPage?: string
  capturedAt: string
}

const SEARCH_ENGINES = /(^|\.)(google|bing|yahoo|duckduckgo|yandex|baidu|ecosia|brave)\./i

/** The referrer, only when it is another website. */
function externalReferrer(): URL | undefined {
  try {
    const url = new URL(document.referrer)
    return url.hostname === window.location.hostname ? undefined : url
  } catch {
    return undefined
  }
}

function readTouch(): Touch {
  const query = new URLSearchParams(window.location.search)
  const param = (name: string, max: number) => query.get(name)?.trim().slice(0, max) || undefined
  const referrer = externalReferrer()
  const touch: Touch = {
    channel: 'direct',
    source: param('utm_source', 100),
    medium: param('utm_medium', 100),
    campaign: param('utm_campaign', 150),
    term: param('utm_term', 150),
    content: param('utm_content', 150),
    gclid: param('gclid', 200),
    gbraid: param('gbraid', 200),
    wbraid: param('wbraid', 200),
    fbclid: param('fbclid', 200),
    referrer: referrer?.href.slice(0, 600),
    landingPage: window.location.href.slice(0, 600),
    capturedAt: new Date().toISOString(),
  }
  // fbclid alone is not a campaign: Facebook and Instagram add it to unpaid links too
  if (touch.source || touch.medium || touch.campaign || touch.gclid || touch.gbraid || touch.wbraid) touch.channel = 'campaign'
  else if (referrer && SEARCH_ENGINES.test(referrer.hostname)) touch.channel = 'organic'
  else if (referrer || touch.fbclid) touch.channel = 'referral'
  return touch
}

function stored(key: string): Touch | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

/** This page load, in case storage is blocked. */
let current: Touch | null = null

/** Called once, when the page loads. */
export function initAttribution() {
  current = readTouch()
  try {
    if (!stored(FIRST_KEY)) localStorage.setItem(FIRST_KEY, JSON.stringify(current))
    if (current.channel !== 'direct' || !stored(LAST_KEY)) localStorage.setItem(LAST_KEY, JSON.stringify(current))
  } catch { /* storage blocked: this visit is still sent */ }
}

export const getAttribution = () => ({ first: stored(FIRST_KEY) ?? current, last: stored(LAST_KEY) ?? current })
