import { leadStats, archivedIds } from '@/lib/lead-stats'
import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'
import { getAnalytics } from '@/lib/ga4'
import { getSearchPerformance, getTopQueries, getTopPages } from '@/lib/search-console'

export const dynamic = 'force-dynamic'
export const maxDuration = 30

export async function GET(request) {
  if (!process.env.JWT_SECRET || !requireAdmin(request))
    return NextResponse.json({error:'Unauthorized'},{status:401})
  const requested=Number(new URL(request.url).searchParams.get('days'))
  const days=[7,28,90].includes(requested)?requested:28
  const [stats,analytics,performance,topQueries,topPages]=await Promise.all([
    archivedIds().then(ids=>leadStats(days,ids)).catch(()=>null),
    getAnalytics(days),
    ...[getSearchPerformance,getTopQueries,getTopPages].map(fn=>fn(days).catch(()=>null))
  ])
  return NextResponse.json({days,...stats,...analytics,searchConsole:{performance,topQueries,topPages}},
    {headers:{'Cache-Control':'private, no-store'}})
}
