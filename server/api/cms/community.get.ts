// server/api/cms/community.get.ts
import { defineEventHandler } from 'h3'
import { fetchWpJsonFeed } from '../../utils/wpPublicCms'

export default defineEventHandler(async () => {
  const members = await fetchWpJsonFeed<unknown[]>('community-data', [])
  return Array.isArray(members) ? members : []
})