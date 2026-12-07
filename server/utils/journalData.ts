// ~~/server/utils/journalData.ts
import { fetchWpJsonFeed } from './wpPublicCms'

export type JournalCategoryType = 'insights' | 'stories'

export type JournalHomePlacement = 'none' | 'featured' | 'listing'

export type JournalSubcategoryId =
  | 'field-notes'
  | 'living-heritage'
  | 'responsible-travel'
  | 'research-perspectives'
  | 'ideas-collaborations'
  | 'people-communities'
  | 'journey-stories'
  | 'travel-experiences'
  | 'traveller-stories'
  | 'case-studies'

export type JournalLegacyCategoryId =
  | 'nature'
  | 'culture'
  | 'stays'
  | 'offbeat'
  | 'wellness'
  | 'bespoke'

export interface JournalSubcategoryConfig {
  id: JournalSubcategoryId
  category: JournalCategoryType
  label: string
  description: string
  defaultContentTypeLabel: string
  legacyCategory: JournalLegacyCategoryId
}

export const JOURNAL_SUBCATEGORIES: JournalSubcategoryConfig[] = [
  {
    id: 'field-notes',
    category: 'insights',
    label: 'Field Notes',
    description: 'Travel observations · Village life · Reflections · Discoveries',
    defaultContentTypeLabel: 'INSIGHT',
    legacyCategory: 'offbeat'
  },
  {
    id: 'living-heritage',
    category: 'insights',
    label: 'Living Heritage',
    description: 'Folk arts · Architecture · Rituals · Crafts · Folklore',
    defaultContentTypeLabel: 'INSIGHT',
    legacyCategory: 'culture'
  },
  {
    id: 'responsible-travel',
    category: 'insights',
    label: 'Responsible Travel',
    description: 'Regenerative travel · Sustainability · Community tourism · Tourism impact',
    defaultContentTypeLabel: 'INSIGHT',
    legacyCategory: 'nature'
  },
  {
    id: 'research-perspectives',
    category: 'insights',
    label: 'Research & Perspectives',
    description: 'Research · Documentation · Cultural insights · Essays · Opinions',
    defaultContentTypeLabel: 'ESSAY',
    legacyCategory: 'culture'
  },
  {
    id: 'ideas-collaborations',
    category: 'insights',
    label: 'Ideas & Collaborations',
    description: 'Collaborations · Workshops · Consulting · Projects · New initiatives',
    defaultContentTypeLabel: 'PERSPECTIVE',
    legacyCategory: 'bespoke'
  },
  {
    id: 'people-communities',
    category: 'stories',
    label: 'People & Communities',
    description: 'Artisans · Artists · Communities · Cultural practitioners · Local knowledge',
    defaultContentTypeLabel: 'STORY',
    legacyCategory: 'culture'
  },
  {
    id: 'journey-stories',
    category: 'stories',
    label: 'Journey Stories',
    description: 'Journeys · Destinations · Encounters · Discoveries · Moments',
    defaultContentTypeLabel: 'STORY',
    legacyCategory: 'offbeat'
  },
  {
    id: 'travel-experiences',
    category: 'stories',
    label: 'Travel Experiences',
    description: 'Culture · Nature · Food · Heritage · Wildlife · Festivals',
    defaultContentTypeLabel: 'EXPERIENCE',
    legacyCategory: 'nature'
  },
  {
    id: 'traveller-stories',
    category: 'stories',
    label: 'Traveller Stories',
    description: 'Reflections · Testimonials · Memories · Guest experiences',
    defaultContentTypeLabel: 'REFLECTION',
    legacyCategory: 'stays'
  },
  {
    id: 'case-studies',
    category: 'stories',
    label: 'Case Studies',
    description: 'Journey planning · Itinerary design · Experiences · Outcomes · Feedback',
    defaultContentTypeLabel: 'CASE STUDY',
    legacyCategory: 'bespoke'
  }
]

export interface JournalMeta {
  id: string
  slug: string
  layout?: 'article' | 'listicle'
  category: JournalCategoryType
  type: JournalCategoryType
  subcategory: JournalSubcategoryId
  subcategoryLabel: string
  contentTypeLabel: string
  categoryLabel: string
  featured: boolean
  homePlacement?: JournalHomePlacement
  relatedSlugs?: string[]
  title: string
  excerpt: string
  headerQuote: string
  author: string
  readTime: string
  publishDate: string
  tags: [string, string, string]
  categories: JournalLegacyCategoryId[]
  topics: string[]
  image: string
  imageWidth?: number
  imageHeight?: number
  alt: string
  wpPageId?: number
}

export interface JournalParagraphEntry {
  text: string
  level?: 1 | 2 | 3
}

export interface JournalListEntry {
  title?: string
  text: string
}

export interface JournalListConfig {
  type?: 'unordered' | 'ordered' | 'divided'
  level?: 1 | 2 | 3
  items: Array<string | JournalListEntry>
}

export interface JournalCalloutListConfig {
  title?: string
  level?: 2 | 3
  items: Array<string | JournalListEntry>
}

export interface JournalYoutubeVideoConfig {
  videoId: string
  thumbnail: string
  alt: string
  width?: number
  height?: number
}

export interface JournalMediaImageEntry {
  src: string
  alt?: string
  caption?: string
  width?: number
  height?: number
}

export type JournalBannerType =
  | 'plan'
  | 'itineraries'
  | 'partner'
  | 'impact'
  | 'about'
  | 'contact'

export interface JournalContentBlock {
  type:
    | 'text'
    | 'heading'
    | 'paragraph'
    | 'quote'
    | 'image-split'
    | 'highlights'
    | 'callout'
    | 'callout-note'
    | 'horizontal-slider'
    | 'slider'
    | 'masonry'
    | 'youtube'
    | 'impact-stats'
    | 'author-profile'
    | 'cta-banner'
    | string
  id?: string
  bannerType?: JournalBannerType
  ctaLabel?: string
  to?: string
  variant?: 'boxed' | 'border'
  theme?: 'light' | 'cream' | 'blue' | 'mixed'
  eyebrow?: string
  eyebrowLevel?: 1 | 2
  title?: string
  titleLevel?: 1 | 2 | 3
  subtitle?: string
  text?: string
  paragraph?: string
  paragraphLevel?: 1 | 2 | 3
  paragraphs?: Array<string | JournalParagraphEntry>
  list?: JournalListConfig
  listType?: 'unordered' | 'ordered'
  unorderedList?: JournalCalloutListConfig
  orderedList?: JournalCalloutListConfig
  quoteAuthor?: string
  quoteRole?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  imagePosition?: 'left' | 'right'
  items?: string[]
  stats?: Array<{ value: string; label: string; description?: string } | JournalListEntry>
  images?: Array<
    | string
    | JournalMediaImageEntry
    | {
        src: string
        alt?: string
        width?: number
        height?: number
        caption?: string
      }
  >
  videoId?: string
  caption?: string
  captions?: string[]
  captionMob?: boolean
  captionPc?: boolean
  width?: number
  height?: number
  autoplay?: boolean
  interval?: number
  sliderHeight?: number
  innerRounding?: boolean
  maxCols?: 1 | 2 | 3 | 4 | undefined
  video?: JournalYoutubeVideoConfig
  thumbnail?: string
  imageCols?: 4 | 5 | 6 | 7
  aspectRatio?: '1:1' | '4:3' | '3:4' | '2:3' | '3:2' | '16:10' | '16:9' | string
  mobileOrder?: 'image-first' | 'text-first'
  verticalAlign?: 'top' | 'center'
  sectionId?: string
  data?: Omit<Partial<JournalContentBlock>, 'type' | 'data'>
}

export type JournalBlock = JournalContentBlock

export interface JournalListicleCover {
  image: string
  imageWidth?: number
  imageHeight?: number
  alt?: string
  eyebrow?: string
  title?: string
}

export interface JournalListicleSlide {
  id?: string
  image: string
  imageWidth?: number
  imageHeight?: number
  alt?: string
  eyebrow?: string
  title: string
  text: string
  ctaLabel?: string
  to?: string
}

export interface JournalListicleConfig {
  autoplayInterval?: number
  cover: JournalListicleCover
  slides: JournalListicleSlide[]
}

export interface JournalFullRecord {
  meta: JournalMeta
  blocks: JournalContentBlock[]
  listicle?: JournalListicleConfig
}

export interface JournalSinglePayload {
  record: JournalFullRecord
  related: JournalMeta[]
}

export const getWpJournalPostSlug = (slug: string): string =>
  `journal-post-${slug.trim().toLowerCase()}`

export async function fetchJournalIndexFromWp(): Promise<JournalMeta[]> {
  const items = await fetchWpJsonFeed<JournalMeta[]>('journal-index', [])
  if (!Array.isArray(items)) return []

  return [...items]
    .filter((entry) => Boolean(entry?.slug && entry?.title))
    .sort(
      (a, b) =>
        new Date(b.publishDate || 0).getTime() - new Date(a.publishDate || 0).getTime()
    )
}

export async function fetchJournalRecordFromWp(
  slug: string
): Promise<JournalFullRecord | null> {
  const cleanSlug = slug.trim().toLowerCase()
  if (!cleanSlug) return null

  const record = await fetchWpJsonFeed<JournalFullRecord | null>(
    getWpJournalPostSlug(cleanSlug),
    null
  )

  if (!record || typeof record !== 'object' || !record.meta?.slug) {
    return null
  }

  return {
    ...record,
    blocks: Array.isArray(record.blocks) ? record.blocks : []
  }
}