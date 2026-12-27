import { leadStats, archivedIds } from '@/lib/lead-stats'
import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import { getOverview, getTrafficSources, getTopPages as getGaTopPages } from '@/lib/ga4'
import { getSearchPerformance, getTopQueries, getTopPages as getScTopPages } from '@/lib/search-console'

export const dynamic = 'force-dynamic'

export async function GET(request) {
  const auth = requireAdmin(request)
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const requested = Number(searchParams.get('days'))
  const days = [7,28,90].includes(requested) ? requested : 28
  const since = new Date(Date.now() - days * 86400000)
  const archived = await archivedIds().catch(() => null)
  const funnel = archived && await leadStats(days, archived).catch(()=>null)
  const count = extra => prisma.contactMessage.count({where:{id:{notIn:archived},createdAt:{gte:since},...extra}})
  const inquiries = archived && await Promise.all([
    count({}), count({isRead:false}), count({repliedAt:{not:null}}),
    count({message:{startsWith:'Tagged visit: chatgpt.com\n'}}),
    count({message:{startsWith:'Tagged visit: google-referral\n'}}),
  ]).then(([total,unread,replied,chatgpt,google])=>({total,unread,replied,chatgpt,google})).catch(()=>null)

  try {
    const [ga4Overview, ga4Sources, ga4Pages, scPerformance, scQueries, scPages] = await Promise.all([
      getOverview(days),
      getTrafficSources(days),
      getGaTopPages(days),
      getSearchPerformance(days),
      getTopQueries(days),
      getScTopPages(days),
    ].map(result => result.catch(() => null)))

    return NextResponse.json({
      configured: true, inquiries, funnel,
      days,
      ga4: {
        overview: ga4Overview,
        trafficSources: ga4Sources,
        topPages: ga4Pages,
      },
      searchConsole: {
        performance: scPerformance,
        topQueries: scQueries,
        topPages: scPages,
      },
    })
  } catch (err) {
    console.error('Analytics API error:', err.message)
    return NextResponse.json({
      configured: true, inquiries, funnel,
      error: 'Google 数据暂不可用',
      ga4: null,
      searchConsole: null,
    })
  }
}
