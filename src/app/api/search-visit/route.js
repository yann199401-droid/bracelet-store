import { channels, focusChannels, validEntry } from '@/lib/channels.mjs'
import { issueVisit } from '@/lib/visit-receipt.mjs'
import prisma from '@/lib/prisma'

export async function POST(request) {
  if (request.headers.get('sec-fetch-site') !== 'same-origin') return new Response(null,{status:403})
  const channel = request.headers.get('x-visit-channel')
  if (!channels.includes(channel)) return new Response(null,{status:400})
  const now=new Date()
  const raw=request.headers.get('x-visit-entry')
  const entry=raw && focusChannels.includes(channel)?validEntry(raw):null
  const receipt=issueVisit(channel,now,entry)
  const suffix=now.toISOString().slice(0,10)+':'+channel
  const key='visit:'+suffix
  // One counter per eligible visit. The channel suffix also matches older counters.
  const tracked='tracked:'+now.toISOString().slice(0,10)+':'+(entry?entry+':':'')+channel
  await prisma.$executeRaw`INSERT INTO "SiteSetting" ("key","value")
    SELECT ${key}::text, '1'::text UNION ALL SELECT ${tracked}::text,'1'::text WHERE ${!!receipt}::boolean
    ON CONFLICT ("key") DO UPDATE SET "value" = ("SiteSetting"."value"::bigint + 1)::text`
  return Response.json({receipt},{headers:{'Cache-Control':'no-store'}})
}
