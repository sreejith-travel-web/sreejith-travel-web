// ~~/server/api/itineraries/[slug].get.ts
import { defineEventHandler, getRouterParam, createError } from 'h3'
import {
  fetchItinerariesIndexFromWp,
  fetchItineraryRecordFromWp,
  type ItineraryMeta,
  type ItinerarySinglePayload
} from '~~/server/utils/itinerariesData'

export default defineEventHandler(
  async (event): Promise<ItinerarySinglePayload> => {
    const rawSlug = getRouterParam(event, 'slug')
    const target = rawSlug?.toLowerCase().trim()

    if (!target || !/^[a-z0-9-]+$/i.test(target)) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Invalid or missing itinerary slug'
      })
    }

    const [directRecord, indexList] = await Promise.all([
      fetchItineraryRecordFromWp(target),
      fetchItinerariesIndexFromWp()
    ])

    let found = directRecord

    // Dual-identifier support: resolve by meta.id (e.g. "sig-9") if not matched by slug directly
    if (!found) {
      const matchedById = indexList.find(
        (entry) => entry.id?.toLowerCase() === target
      )
      if (matchedById?.slug) {
        found = await fetchItineraryRecordFromWp(matchedById.slug)
      }
    }

    if (!found) {
      throw createError({
        statusCode: 404,
        statusMessage: `Itinerary "${rawSlug}" not found`
      })
    }

    const selfSlug = found.meta.slug
    const usedSlugs = new Set<string>([selfSlug])
    const manualRelated: ItineraryMeta[] = []

    // 1. Honor optional manual relatedSlugs in exact order (skipping self, duplicates, or deleted routes)
    if (Array.isArray(found.relatedSlugs) && found.relatedSlugs.length > 0) {
      for (const rawTarget of found.relatedSlugs) {
        if (manualRelated.length >= 3) break
        const cleanTarget = String(rawTarget || '')
          .trim()
          .toLowerCase()
        if (!cleanTarget || usedSlugs.has(cleanTarget)) continue

        const matched = indexList.find(
          (item) =>
            item.slug.toLowerCase() === cleanTarget ||
            item.id?.toLowerCase() === cleanTarget
        )
        if (matched && !usedSlugs.has(matched.slug)) {
          manualRelated.push(matched)
          usedSlugs.add(matched.slug)
        }
      }
    }

    // 2. Smart Automatic Matcher (100% auto default + backfills any unfilled manual slots up to 3)
    const selfCategories = new Set(found.meta.categories || [])
    const countOverlap = (candidate: ItineraryMeta): number =>
      (candidate.categories || []).reduce(
        (acc, cat) => acc + (selfCategories.has(cat) ? 1 : 0),
        0
      )

    const remainingPool = indexList.filter((m) => !usedSlugs.has(m.slug))

    const sameTypeWithTheme = remainingPool
      .filter(
        (m) => m.type === found.meta.type && countOverlap(m) > 0
      )
      .sort((a, b) => countOverlap(b) - countOverlap(a))

    const sameTypeRemaining = remainingPool.filter(
      (m) =>
        m.type === found.meta.type &&
        !sameTypeWithTheme.some((x) => x.slug === m.slug)
    )

    const crossTypeWithTheme = remainingPool
      .filter(
        (m) => m.type !== found.meta.type && countOverlap(m) > 0
      )
      .sort((a, b) => countOverlap(b) - countOverlap(a))

    const otherEntries = remainingPool.filter(
      (m) =>
        !sameTypeWithTheme.some((x) => x.slug === m.slug) &&
        !sameTypeRemaining.some((x) => x.slug === m.slug) &&
        !crossTypeWithTheme.some((x) => x.slug === m.slug)
    )

    const relatedItems: ItineraryMeta[] = [
      ...manualRelated,
      ...sameTypeWithTheme,
      ...sameTypeRemaining,
      ...crossTypeWithTheme,
      ...otherEntries
    ].slice(0, 3)

    return {
      ...found,
      relatedItems
    }
  }
)