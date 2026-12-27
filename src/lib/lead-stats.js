import prisma from '@/lib/prisma'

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

export async function leadStats(days, archived) {
  const start = new Date()
  start.setUTCHours(0,0,0,0)
  start.setUTCDate(start.getUTCDate()-days+1)
  const [counts,leads] = await Promise.all([
    prisma.siteSetting.findMany({where:{key:{startsWith:'visit:',gte:'visit:'+start.toISOString().slice(0,10)}},select:{key:true,value:true}}),
    prisma.contactMessage.findMany({where:{id:{notIn:archived},createdAt:{gte:start},message:{startsWith:'Tagged visit: '}},select:{id:true,message:true}})
  ])
  const qualified = await qualification(leads.map(l=>l.id))
  return ['google-referral','chatgpt.com'].map(channel=>{
    const visits = counts.filter(c=>c.key.endsWith(':'+channel)).reduce((n,c)=>n+Number(c.value),0)
    const tagged = leads.filter(l=>l.message.startsWith('Tagged visit: '+channel+'\nVisit counted\n'))
    return {channel, visits, inquiries:tagged.length, valid:tagged.filter(l=>qualified.has(l.id)).length}
  })
}
