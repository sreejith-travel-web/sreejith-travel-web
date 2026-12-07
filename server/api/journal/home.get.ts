// ~~/server/api/journal/home.get.ts
import { defineEventHandler, getQuery } from 'h3'
import { fetchJournalIndexFromWp, type JournalMeta } from '~~/server/utils/journalData'

export interface HomeFeaturedJournalResponse {
  featured: JournalMeta | null
  listing: JournalMeta[]
}

const cleanSlug = (raw: string): string =>
  raw
    .trim()
    .replace(/^\/journal\//i, '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()

export default defineEventHandler(async (event): Promise<HomeFeaturedJournalResponse> => {
  const indexList = await fetchJournalIndexFromWp()
  if (indexList.length === 0) {
    return { featured: null, listing: [] }
  }

  const query = getQuery(event)
  const rawFeaturedQuery =
    typeof query.featuredSlug === 'string' ? cleanSlug(query.featuredSlug) : ''

  const rawListingParam = query.listingSlugs
  const queryListingSlugs = (
    Array.isArray(rawListingParam)
      ? rawListingParam.flatMap((s) => String(s).split(','))
      : typeof rawListingParam === 'string'
        ? rawListingParam.split(',')
        : []
  )
    .map(cleanSlug)
    .filter(Boolean)

  // 1. Resolve Top Featured Card: Query Slug -> Studio Pin ('featured') -> First featured: true -> Newest
  const featured: JournalMeta | null =
    (rawFeaturedQuery
      ? indexList.find((m) => m.slug.toLowerCase() === rawFeaturedQuery)
      : undefined) ||
    indexList.find((m) => m.homePlacement === 'featured') ||
    indexList.find((m) => m.featured) ||
    indexList[0] ||
    null

  const remainingPool = indexList.filter((m) => m.slug !== featured?.slug)

  // 2. Resolve 3-Card Row: Query Slugs -> Studio Pins ('listing') -> Backfill Newest Remaining
  const selectedListing: JournalMeta[] = []
  const pushUnique = (item?: JournalMeta) => {
    if (!item || selectedListing.length >= 3) return
    if (!selectedListing.some((existing) => existing.slug === item.slug)) {
      selectedListing.push(item)
    }
  }

  for (const qSlug of queryListingSlugs) {
    pushUnique(remainingPool.find((m) => m.slug.toLowerCase() === qSlug))
  }

  for (const pinned of remainingPool.filter((m) => m.homePlacement === 'listing')) {
    pushUnique(pinned)
  }

  for (const fallbackItem of remainingPool) {
    pushUnique(fallbackItem)
  }

  return {
    featured,
    listing: selectedListing.slice(0, 3)
  }
})