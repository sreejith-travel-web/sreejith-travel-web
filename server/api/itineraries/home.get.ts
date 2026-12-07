// ~~/server/api/itineraries/home.get.ts
import { defineEventHandler } from 'h3'
import {
  fetchItinerariesIndexFromWp,
  type ItineraryMeta
} from '~~/server/utils/itinerariesData'

export interface HomeFeaturedItinerariesResponse {
  signature: ItineraryMeta[]
  collaborated: ItineraryMeta[]
}

export default defineEventHandler(
  async (): Promise<HomeFeaturedItinerariesResponse> => {
    const indexList = await fetchItinerariesIndexFromWp()
    const signature: ItineraryMeta[] = []
    const collaborated: ItineraryMeta[] = []

    for (const meta of indexList) {
      if (!meta?.featuredHome) continue

      if (meta.type === 'signature') {
        signature.push(meta)
      } else if (meta.type === 'collaborated') {
        collaborated.push(meta)
      }
    }

    return {
      signature,
      collaborated
    }
  }
)