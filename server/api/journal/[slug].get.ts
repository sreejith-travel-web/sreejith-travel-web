// ~~/server/api/journal/[slug].get.ts
import { defineEventHandler, getRouterParam, createError } from 'h3'
import {
  fetchJournalIndexFromWp,
  fetchJournalRecordFromWp,
  type JournalMeta,
  type JournalSinglePayload
} from '~~/server/utils/journalData'

export default defineEventHandler(async (event): Promise<JournalSinglePayload> => {
  const rawSlug = getRouterParam(event, 'slug')
  const slug = rawSlug?.toLowerCase().trim()

  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Invalid or missing journal slug'
    })
  }

  const [found, indexList] = await Promise.all([
    fetchJournalRecordFromWp(slug),
    fetchJournalIndexFromWp()
  ])

  if (!found) {
    throw createError({
      statusCode: 404,
      statusMessage: `Journal story "${rawSlug}" not found`
    })
  }

  const selfSlug = found.meta.slug
  const usedSlugs = new Set<string>([selfSlug])
  const manualRelated: JournalMeta[] = []

  // 1. Honor optional manual related slugs in exact order (skipping self, duplicates, or deleted stories)
  if (Array.isArray(found.meta.relatedSlugs) && found.meta.relatedSlugs.length > 0) {
    for (const rawTarget of found.meta.relatedSlugs) {
      if (manualRelated.length >= 3) break
      const cleanTarget = String(rawTarget || '').trim().toLowerCase()
      if (!cleanTarget || usedSlugs.has(cleanTarget)) continue

      const matched = indexList.find((item) => item.slug === cleanTarget)
      if (matched) {
        manualRelated.push(matched)
        usedSlugs.add(matched.slug)
      }
    }
  }

  // 2. Smart automatic matcher (handles 100% auto mode + backfills any unfilled manual slots up to 3)
  const sameSubcategory = indexList.filter(
    (meta) => !usedSlugs.has(meta.slug) && meta.subcategory === found.meta.subcategory
  )

  const sameCategory = indexList.filter(
    (meta) =>
      !usedSlugs.has(meta.slug) &&
      meta.category === found.meta.category &&
      !sameSubcategory.some((s) => s.slug === meta.slug)
  )

  const otherEntries = indexList.filter(
    (meta) =>
      !usedSlugs.has(meta.slug) &&
      !sameSubcategory.some((s) => s.slug === meta.slug) &&
      !sameCategory.some((c) => c.slug === meta.slug)
  )

  const related: JournalMeta[] = [
    ...manualRelated,
    ...sameSubcategory,
    ...sameCategory,
    ...otherEntries
  ].slice(0, 3)

  return {
    record: found,
    related
  }
})