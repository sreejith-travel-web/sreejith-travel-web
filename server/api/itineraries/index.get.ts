// ~~/server/api/itineraries/index.get.ts
import { defineEventHandler } from 'h3'
import {
  fetchItinerariesIndexFromWp,
  type ItineraryMeta
} from '~~/server/utils/itinerariesData'

export default defineEventHandler(async (): Promise<ItineraryMeta[]> => {
  return await fetchItinerariesIndexFromWp()
})