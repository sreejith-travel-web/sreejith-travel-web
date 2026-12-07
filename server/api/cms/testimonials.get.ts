// server/api/cms/testimonials.get.ts
import { defineEventHandler } from 'h3'
import { fetchWpJsonFeed } from '../../utils/wpPublicCms'

export default defineEventHandler(async () => {
  const items = await fetchWpJsonFeed<unknown[]>('testimonials-data', [])
  return Array.isArray(items) ? items : []
})