import prisma from '@/lib/prisma'
import { channels, focusChannels, entryLabels } from './channels.mjs'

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
  const [qualified,tracked,associations] = await Promise.all([
    qualification(leads.map(l=>l.id)).catch(()=>null),
    prisma.siteSetting.findMany({
      where:{key:{gte:'tracked:'+from+':',lt:'tracked:'+end.toISOString().slice(0,10)+':'}},
      select:{key:true,value:true}
    }).catch(()=>null),
    prisma.siteSetting.findMany({
      where:{key:{in:leads.map(l=>'leadVisit:'+l.id)}},select:{key:true,value:true}
    }).catch(()=>null)
  ])
  const ids=new Map(associations?.map(r=>[r.key,r.value]))
  const valid = rows => qualified ? rows.filter(l=>qualified.has(l.id)).length : null
  const sum=(rows,channel)=>rows?.filter(c=>c.key.endsWith(':'+channel)).reduce((n,c)=>n+Number(c.value),0) ?? null
  const ratio=(n,d)=>n!=null&&d>0&&n<=d?n/d:null
  const entries=[]
  function metrics(channel,tagged){
    const visits=sum(counts,channel)
    const eligible=sum(tracked,channel)
    const accepted=valid(tagged)
    const matches=tagged.filter(l=>{
      const [day,source,id]=ids.get('leadVisit:'+l.id)?.split(':')||[]
      return id && source===channel && day>=from && day<=through
    })
    const unique=rows=>associations?new Set(rows.map(l=>ids.get('leadVisit:'+l.id))).size:null
    const converted=unique(matches)
    const qualifiedVisits=qualified?unique(matches.filter(l=>qualified.has(l.id))):null
    if(focusChannels.includes(channel)&&tracked){
      // A visit may yield several inquiries, including several qualified ones.
      for(const entry of Object.keys(entryLabels)){
        const eligibleForEntry=sum(tracked.filter(row=>{
          const parts=row.key.split(':')
          return (parts.length===4?parts[2]:'legacy')===entry
        }),channel)
        const group=matches.filter(l=>(ids.get('leadVisit:'+l.id).split(':')[3]||'legacy')===entry)
        if(!eligibleForEntry && !group.length)continue
        const successes=qualified?unique(group.filter(l=>qualified.has(l.id))):null
        entries.push({channel,entry,eligible:eligibleForEntry,inquiries:associations?group.length:null,
          valid:associations?valid(group):null,qualifiedVisits:successes,conversion:ratio(successes,eligibleForEntry)})
      }
    }
    return {channel,visits,inquiries:tagged.length,valid:accepted,eligible,converted,qualifiedVisits,
      matchedValid:associations?valid(matches):null,quality:ratio(accepted,tagged.length),
      submissionRate:ratio(converted,eligible),conversion:ratio(qualifiedVisits,eligible)}
  }
  const funnel=channels.map(channel=>metrics(channel,leads.filter(l=>l.message.startsWith('Tagged visit: '+channel+'\n'))))
  const untagged=leads.filter(l=>!channels.some(c=>l.message.startsWith('Tagged visit: '+c+'\n')))
  if(untagged.length)funnel.push({...metrics('untagged',untagged),visits:null,eligible:null})
  const inquiries = {
    total:leads.length, unread:leads.filter(l=>!l.isRead).length,
    replied:leads.filter(l=>l.repliedAt).length,valid:valid(leads),
    google:funnel.find(r=>r.channel==='google-referral').inquiries,
    chatgpt:funnel.find(r=>r.channel==='chatgpt.com').inquiries,
  }
  return {inquiries,funnel,entries:tracked?entries:null,period:{from,through}}
}
