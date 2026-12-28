import { channels } from '@/lib/channels.mjs'
import prisma from '@/lib/prisma'

export async function POST(request) {
  if (request.headers.get('sec-fetch-site') !== 'same-origin') return new Response(null,{status:403})
  const channel = request.headers.get('x-visit-channel')
  if (!channels.includes(channel)) return new Response(null,{status:400})
  const key = 'visit:'+new Date().toISOString().slice(0,10)+':'+channel
  await prisma.$executeRaw`INSERT INTO "SiteSetting" ("key","value") VALUES (${key},'1')
    ON CONFLICT ("key") DO UPDATE SET "value" = ("SiteSetting"."value"::bigint + 1)::text`
  return new Response(null,{status:204})
}
