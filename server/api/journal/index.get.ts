// ~~/server/api/journal/index.get.ts
import { defineEventHandler } from 'h3'
import { fetchJournalIndexFromWp, type JournalMeta } from '~~/server/utils/journalData'

export default defineEventHandler(async (): Promise<JournalMeta[]> => {
  return await fetchJournalIndexFromWp()
})