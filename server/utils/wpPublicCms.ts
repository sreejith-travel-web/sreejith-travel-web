// server/utils/wpPublicCms.ts
interface WpPublicPageItem {
  id: number
  slug: string
  modified_gmt?: string
  content?: {
    rendered?: string
  }
}

const decodeHtmlEntities = (input: string): string =>
  input
    .replace(/�*34;|"/gi, '"')
    .replace(/�*39;|'/gi, "'")
    .replace(/‘|’|‘|’/g, "'")
    .replace(/“|”|“|”/g, '"')
    .replace(/–|—/g, '—')
    .replace(/ | /gi, ' ')
    .replace(/<|�*60;/gi, '<')
    .replace(/>|�*62;/gi, '>')
    .replace(/&|�*38;/gi, '&')

export const parseWpRenderedJson = <T>(renderedHtml: string, fallback: T): T => {
  const trimmed = renderedHtml.trim()
  if (!trimmed) return fallback

  const preMatch = trimmed.match(/<pre[^>]*>([\s\S]*?)<\/pre>/i)
  const rawBody = (preMatch ? preMatch[1]! : trimmed.replace(/<[^>]*>/g, '')).trim()
  if (!rawBody) return fallback

  // Pass 1: Direct parse (matches Concierge ASCII-safe \uXXXX JSON output bit-for-bit)
  try {
    return JSON.parse(rawBody) as T
  } catch {
    // Pass 2: Fallback entity decoder if page was ever opened/saved inside WP Admin
    try {
      return JSON.parse(decodeHtmlEntities(rawBody).trim()) as T
    } catch (err) {
      console.error('[WP CMS JSON Parse Error]:', err)
      return fallback
    }
  }
}

export const fetchWpJsonFeed = async <T>(slug: string, fallback: T): Promise<T> => {
  const config = useRuntimeConfig()
  const domain = String(
    config.wpSiteDomain || process.env.WP_SITE_DOMAIN || 'sreejithtravelweb.wordpress.com'
  ).trim()

  const endpoint = `https://public-api.wordpress.com/wp/v2/sites/${encodeURIComponent(
    domain
  )}/pages?slug=${encodeURIComponent(slug)}&_fields=id,slug,modified_gmt,content`

  try {
    const res = await fetch(endpoint, {
      headers: {
        Accept: 'application/json',
        'Cache-Control': 'no-cache'
      }
    })

    if (!res.ok) {
      console.warn(
        `[WP CMS] Could not read "${slug}" from ${domain} (HTTP ${res.status}). Ensure WordPress site visibility is Public.`
      )
      return fallback
    }

    const pages = (await res.json()) as WpPublicPageItem[]
    if (!Array.isArray(pages) || pages.length === 0) {
      return fallback
    }

    const rendered = pages[0]?.content?.rendered || ''
    return parseWpRenderedJson<T>(rendered, fallback)
  } catch (err) {
    console.error(`[WP CMS Fetch Error - ${slug}]:`, err)
    return fallback
  }
}