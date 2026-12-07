// ~~/server/utils/itinerariesData.ts
import { fetchWpJsonFeed } from './wpPublicCms'

export type ItineraryType = 'signature' | 'collaborated' | 'essential'
export type ItineraryCategoryId =
  | 'nature'
  | 'culture'
  | 'stays'
  | 'offbeat'
  | 'wellness'
  | 'bespoke'

export interface FeaturedHighlight {
  icon: 'boat' | 'village' | 'temple' | 'wellness'
  label: string
}

export interface CollaboratorInfo {
  name: string
  role: string
  avatar: string
}

export interface ItineraryMeta {
  id: string
  slug: string
  type: ItineraryType
  featured: boolean
  featuredHome?: boolean
  title: string
  region: string
  days: number
  categories: ItineraryCategoryId[]
  tags: [string, string, string]
  intro: string
  image: string
  imageWidth?: number
  imageHeight?: number
  alt: string
  collaborator?: CollaboratorInfo
  featuredDescription?: string
  highlights?: [
    FeaturedHighlight,
    FeaturedHighlight,
    FeaturedHighlight,
    FeaturedHighlight
  ]
  publishDate?: string
  wpPageId?: number
}

export interface ItinerarySeoConfig {
  pageTitle?: string
  pageDesc?: string
  ogImage?: string
  ogImageAlt?: string
  breadcrumbName?: string
  publishDate?: string
}

export interface ItineraryHeaderSpec {
  breadcrumbs?: Array<{ label: string; to?: string }>
  coverImage: string
  coverWidth?: number
  coverHeight?: number
  coverAlt: string
  eyebrow: string
  title: string
  intro: string
  journeyDetails: Array<{ label: string; value: string }>
}

export interface ItinerarySidebarSpec {
  budgetLabel?: string
  price: string
  priceUnit?: string
  ctaTitle?: string
  ctaSubtitle?: string
  planLabel?: string
  planTo?: string
  enquireLabel?: string
  enquireTo?: string
  partnerEyebrow?: string
  consultLabel?: string
  consultTo?: string
  phone?: string
  whatsapp?: string
  email?: string
  shareTitle?: string
  shareText?: string
}

export interface ItinerarySummaryBlockSpec {
  sectionId?: string
  eyebrow?: string
  title?: string
  paragraphs?: string[]
  image?: string
  imageWidth?: number
  imageHeight?: number
  imageAlt?: string
  imageAspectRatio?: string
  caption?: string
  highlightsTitle?: string
  highlights?: string[]
}

export interface ItineraryProgressionItemSpec {
  id: string
  headerTitle: string
  bodySubtitle?: string
  paragraphs?: string[]
  listTitle?: string
  listItems?: string[]
  imageOrientation?: 'portrait' | 'landscape' | 'square'
  imageLayout?: 'side-by-side' | 'block'
  images?: Array<{
    src: string
    alt: string
    caption?: string
    width?: number
    height?: number
  }>
}

export interface ItineraryProgressionBlockSpec {
  sectionId?: string
  introTitle?: string
  introParagraphs?: string[]
  title: string
  items: ItineraryProgressionItemSpec[]
}

export interface ItineraryChecklistBlockSpec {
  sectionId?: string
  title: string
  items: string[]
  image?: string
  imageWidth?: number
  imageHeight?: number
  imageAlt?: string
  imageAspectRatio?: string
}

export interface ItineraryNumberedListBlockSpec {
  sectionId?: string
  title: string
  items: string[]
}

export interface ItineraryQuoteBlockSpec {
  sectionId?: string
  quote: string
  author?: string
}

export interface ItineraryTipNoteBlockSpec {
  sectionId?: string
  title: string
  text: string
}

export interface ItineraryDesignerProfileBlockSpec {
  sectionId?: string
  eyebrow: string
  name: string
  bio: string
  avatar: string
  avatarAlt?: string
}

export interface ItineraryCustomerQueryItemSpec {
  id: string
  question: string
  paragraphs?: string[]
  listTitle?: string
  listItems?: string[]
}

export interface ItineraryCustomerQueryBlockSpec {
  sectionId?: string
  eyebrow?: string
  title: string
  items: ItineraryCustomerQueryItemSpec[]
}

export interface ItineraryMasonryImageSpec {
  src: string
  alt?: string
  width?: number
  height?: number
  caption?: string
  captionMob?: boolean
  captionPc?: boolean
}

export interface ItineraryMasonryBlockSpec {
  sectionId?: string
  eyebrow?: string
  title?: string
  images: Array<string | ItineraryMasonryImageSpec>
  caption?: string
  captions?: string[]
  captionMob?: boolean
  captionPc?: boolean
}

export interface ItinerarySliderBlockSpec {
  sectionId?: string
  eyebrow?: string
  title?: string
  images: Array<string | ItineraryMasonryImageSpec>
  width?: number
  height?: number
  autoplay?: boolean
  interval?: number
  caption?: string
  captions?: string[]
  captionMob?: boolean
  captionPc?: boolean
}

export interface ItineraryYoutubeBlockSpec {
  sectionId?: string
  eyebrow?: string
  title?: string
  video: {
    videoId: string
    thumbnail: string
    alt: string
    width?: number
    height?: number
  }
  caption?: string
}

export interface ItineraryHorizontalSliderBlockSpec {
  sectionId?: string
  eyebrow?: string
  title?: string
  paragraph?: string
  sliderHeight?: number
  innerRounding?: boolean
  images: Array<string | ItineraryMasonryImageSpec>
  caption?: string
  captions?: string[]
  captionMob?: boolean
  captionPc?: boolean
}

export type ItineraryContentBlock =
  | { type: 'summary'; data: ItinerarySummaryBlockSpec }
  | { type: 'itinerary'; data: ItineraryProgressionBlockSpec }
  | { type: 'checklist'; data: ItineraryChecklistBlockSpec }
  | { type: 'numbered-list'; data: ItineraryNumberedListBlockSpec }
  | { type: 'quote'; data: ItineraryQuoteBlockSpec }
  | { type: 'tip-note'; data: ItineraryTipNoteBlockSpec }
  | { type: 'designer-profile'; data: ItineraryDesignerProfileBlockSpec }
  | { type: 'customer-query'; data: ItineraryCustomerQueryBlockSpec }
  | { type: 'masonry'; data: ItineraryMasonryBlockSpec }
  | { type: 'slider'; data: ItinerarySliderBlockSpec }
  | { type: 'horizontal-slider'; data: ItineraryHorizontalSliderBlockSpec }
  | { type: 'youtube'; data: ItineraryYoutubeBlockSpec }

export interface ItinerarySectionGroup {
  id: 'overview' | 'itinerary' | 'details' | 'essence' | 'essentials' | string
  label: string
  blocks: ItineraryContentBlock[]
}

export interface ItineraryFullRecord {
  meta: ItineraryMeta
  relatedSlugs?: string[]
  seo: ItinerarySeoConfig
  header: ItineraryHeaderSpec
  sidebar: ItinerarySidebarSpec
  sections: ItinerarySectionGroup[]
}

/** Payload returned by /api/itineraries/[slug] with pre-resolved related cards */
export interface ItinerarySinglePayload extends ItineraryFullRecord {
  relatedItems: ItineraryMeta[]
}

const TIER_RANK: Record<string, number> = {
  signature: 1,
  collaborated: 2,
  essential: 3
}

const extractIdNumber = (id?: string): number => {
  const num = Number.parseInt(String(id || '').replace(/[^0-9]/g, ''), 10)
  return Number.isNaN(num) ? 999 : num
}

export const sortItineraryMetaList = <T extends Partial<ItineraryMeta>>(
  items: T[]
): T[] =>
  [...items].sort((a, b) => {
    const tierDiff =
      (TIER_RANK[String(a.type || '')] || 99) -
      (TIER_RANK[String(b.type || '')] || 99)
    if (tierDiff !== 0) return tierDiff
    return extractIdNumber(a.id) - extractIdNumber(b.id)
  })

export const getWpItineraryPostSlug = (slug: string): string =>
  `itinerary-post-${slug.trim().toLowerCase()}`

export async function fetchItinerariesIndexFromWp(): Promise<ItineraryMeta[]> {
  const items = await fetchWpJsonFeed<ItineraryMeta[]>('itineraries-index', [])
  if (!Array.isArray(items)) return []

  const valid = items.filter((entry) => Boolean(entry?.slug && entry?.title))
  return sortItineraryMetaList(valid)
}

export async function fetchItineraryRecordFromWp(
  slug: string
): Promise<ItineraryFullRecord | null> {
  const cleanSlug = slug.trim().toLowerCase()
  if (!cleanSlug) return null

  const record = await fetchWpJsonFeed<ItineraryFullRecord | null>(
    getWpItineraryPostSlug(cleanSlug),
    null
  )

  if (!record || typeof record !== 'object' || !record.meta?.slug) {
    return null
  }

  return {
    ...record,
    sections: Array.isArray(record.sections) ? record.sections : []
  }
}