import { channels } from '@/lib/channels.mjs'
import { issueVisit } from '@/lib/visit-receipt.mjs'
import prisma from '@/lib/prisma'

export async function POST(request) {
  if (request.headers.get('sec-fetch-site') !== 'same-origin') return new Response(null,{status:403})
  const channel = request.headers.get('x-visit-channel')
  if (!channels.includes(channel)) return new Response(null,{status:400})
  const now=new Date()
  const receipt=issueVisit(channel,now)
  const suffix=now.toISOString().slice(0,10)+':'+channel
  const key='visit:'+suffix
  // Start a separate denominator for visits that can be matched and deduplicated.
  await prisma.$executeRaw`INSERT INTO "SiteSetting" ("key","value")
    SELECT ${key}::text, '1'::text UNION ALL SELECT ${'tracked:'+suffix}::text,'1'::text WHERE ${!!receipt}::boolean
    ON CONFLICT ("key") DO UPDATE SET "value" = ("SiteSetting"."value"::bigint + 1)::text`
  return Response.json({receipt},{headers:{'Cache-Control':'no-store'}})
}
