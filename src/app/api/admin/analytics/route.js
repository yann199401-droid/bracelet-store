import { leadStats, archivedIds } from '@/lib/lead-stats'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import { ga4Status, getOverview, getTrafficSources, getTopPages as getGaTopPages } from '@/lib/ga4'
import { getSearchPerformance, getTopQueries, getTopPages as getScTopPages } from '@/lib/search-console'

export const dynamic = 'force-dynamic'

export async function GET(request) {
  const auth = requireAdmin(request)
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const requested = Number(searchParams.get('days'))
  const days = [7,28,90].includes(requested) ? requested : 28
  const stats = await archivedIds().then(ids=>leadStats(days,ids)).catch(()=>null)
  const {inquiries=null,funnel=null,period=null}=stats||{}
  const analyticsStatus=ga4Status()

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
      analyticsStatus, inquiries, funnel, period,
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
      analyticsStatus, inquiries, funnel, period,
      error: 'Google 数据暂不可用',
      ga4: null,
      searchConsole: null,
    })
  }
}
