import prisma from '@/lib/prisma'
import { channels } from './channels.mjs'

// Only run for authenticated admin operations on installations missing SiteSetting.
export async function withLeadSettings(operation) {
  try {
    return await operation()
  } catch (error) {
    if (error.code !== 'P2021') throw error
    await prisma.$executeRaw`CREATE TABLE IF NOT EXISTS "SiteSetting" (
      "id" SERIAL PRIMARY KEY, "key" TEXT NOT NULL UNIQUE, "value" TEXT NOT NULL
    )`
    return operation()
  }
}

export async function qualification(ids) {
  const rows = await prisma.siteSetting.findMany({
    where:{key:{in:ids.map(id=>'qualified:'+id)},value:'yes'},select:{key:true}
  })
  return new Set(rows.map(row=>Number(row.key.split(':')[1])))
}

export async function archivedIds() {
  const rows = await prisma.siteSetting.findMany({
    where: { key: { startsWith: 'archived:' }, value: 'yes' }, select: { key: true }
  })
  return rows.map(row => Number(row.key.slice(9))).filter(Number.isSafeInteger)
}

// Visit counters are stored by UTC day. Use one boundary and one set of leads
// for both panels. Older channel-tagged inquiries may have no visit receipt.
export async function leadStats(days, archived, now = new Date()) {
  const start = new Date(now)
  start.setUTCHours(0,0,0,0)
  start.setUTCDate(start.getUTCDate()-days+1)
  const from = start.toISOString().slice(0,10)
  const through = now.toISOString().slice(0,10)
  const end = new Date(start)
  end.setUTCDate(end.getUTCDate()+days)
  const [counts,leads] = await Promise.all([
    prisma.siteSetting.findMany({
      where:{key:{gte:'visit:'+from+':',lt:'visit:'+end.toISOString().slice(0,10)+':'}},
      select:{key:true,value:true}
    }).catch(()=>null),
    prisma.contactMessage.findMany({
      where:{id:{notIn:archived},createdAt:{gte:start,lte:now}},
      select:{id:true,isRead:true,repliedAt:true,message:true}
    })
  ])
  const qualified = await qualification(leads.map(l=>l.id)).catch(()=>null)
  const valid = rows => qualified ? rows.filter(l=>qualified.has(l.id)).length : null
  const funnel = channels.map(channel=>{
    const visits = counts?.filter(c=>c.key.endsWith(':'+channel)).reduce((n,c)=>n+Number(c.value),0) ?? null
    const prefix = 'Tagged visit: '+channel+'\n'
    const tagged = leads.filter(l=>l.message.startsWith(prefix))
    const counted = tagged.filter(l=>l.message.startsWith(prefix+'Visit counted\n'))
    return {channel,visits,inquiries:tagged.length,valid:valid(tagged),matchedValid:valid(counted)}
  })
  const inquiries = {
    total:leads.length, unread:leads.filter(l=>!l.isRead).length,
    replied:leads.filter(l=>l.repliedAt).length,valid:valid(leads),
    google:funnel.find(r=>r.channel==='google-referral').inquiries,
    chatgpt:funnel.find(r=>r.channel==='chatgpt.com').inquiries,
  }
  return {inquiries,funnel,period:{from,through}}
}
