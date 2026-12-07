// ~~/server/api/cms/sitemap-urls.get.ts
import { defineEventHandler } from 'h3'
import { fetchJournalIndexFromWp } from '~~/server/utils/journalData'
import { fetchItinerariesIndexFromWp } from '~~/server/utils/itinerariesData'

export default defineEventHandler(async () => {
  const [journalItems, itineraryItems] = await Promise.all([
    fetchJournalIndexFromWp(),
    fetchItinerariesIndexFromWp()
  ])

  const journalUrls = journalItems.map((item) => ({
    loc: `/journal/${item.slug}`,
    lastmod: item.publishDate || undefined,
    changefreq: 'monthly' as const,
    priority: 0.7
  }))

  const itineraryUrls = itineraryItems.map((item) => ({
    loc: `/itineraries/${item.slug}`,
    lastmod: item.publishDate || undefined,
    changefreq: 'monthly' as const,
    priority: 0.8
  }))

  return [...itineraryUrls, ...journalUrls]
})