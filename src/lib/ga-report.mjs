// A dimensionless report keeps distinct users, duration and bounce rate at period scope.
const totals=['activeUsers','screenPageViews','sessions','bounceRate','averageSessionDuration','newUsers']
const named=name=>({name})
export const realtimeRequest={metrics:['activeUsers','screenPageViews'].map(named)}
export function formatRealtime(report){
  if(!report || !Array.isArray(report.metricHeaders))return null
  const values=report.rows?.[0]?.metricValues
  const metrics=realtimeRequest.metrics.map(({name})=>{
    const index=report.metricHeaders.findIndex(field=>field.name===name)
    if(index<0)return NaN
    return !report.rows?.length?0:Number(values?.[index]?.value)
  })
  if(metrics.some(n=>!Number.isSafeInteger(n)||n<0))return null
  return {users:metrics[0],views:metrics[1],asOf:new Date().toISOString()}
}
export function reportRequests(days,property){
  if(![7,28,90].includes(days))throw Error('Unsupported date range')
  const report=(dimensions,metrics,limit,orderBy)=>({
    property,dateRanges:[{startDate:(days-1)+'daysAgo',endDate:'today'}],
    dimensions:dimensions.map(named),metrics:metrics.map(named),limit:String(limit),...(orderBy?{orderBys:[orderBy]}:{})
  })
  const top=metricName=>({metric:{metricName},desc:true})
  return [
    report([],totals,1),
    report(['date'],['activeUsers','sessions','screenPageViews'],days,{dimension:{dimensionName:'date'}}),
    report(['sessionSourceMedium','sessionCampaignName'],['sessions','activeUsers','engagedSessions','screenPageViews'],30,top('sessions')),
    report(['pagePath'],['screenPageViews','activeUsers'],20,top('screenPageViews')),
    {...report(['eventName','sessionSourceMedium'],['eventCount'],500,top('eventCount')),
      dimensionFilter:{filter:{fieldName:'eventName',inListFilter:{values:['generate_lead','contact_click']}}}}
  ]
}
export function formatReports(reports){
  if(reports?.length!==5)throw Error('Incomplete report')
  const [summary,series,traffic,pages,events]=reports
  const numbers=row=>(row?.metricValues||[]).map(m=>Number(m.value)||0)
  const label=(r,i=0)=>r.dimensionValues[i]?.value||'(not set)'
  const [activeUsers=0,screenPageViews=0,sessions=0,bounce=0,duration=0,newUsers=0]=numbers(summary.rows?.[0])
  const dateSeries=(series.rows||[]).map(r=>{
    const [users,sessions,pageViews]=numbers(r)
    return {date:label(r).replace(/^(....)(..)(..)$/,'$1-$2-$3'),users,sessions,pageViews}
  })
  const trafficSources=(traffic.rows||[]).map(r=>{
    const [sessions,users,engaged,pageViews]=numbers(r)
    return {source:label(r),campaign:label(r,1),sessions,users,engaged,pageViews}
  })
  const topPages=(pages.rows||[]).map(r=>({path:label(r),pageViews:numbers(r)[0],users:numbers(r)[1]}))
  const bySource=new Map()
  for(const row of events.rows||[]){
    const source=label(row,1)
    const entry=bySource.get(source)||{source,leads:0,clicks:0}
    if(label(row)==='generate_lead')entry.leads+=numbers(row)[0]
    if(label(row)==='contact_click')entry.clicks+=numbers(row)[0]
    bySource.set(source,entry)
  }
  return {hasRows:Boolean(summary.rows?.length||series.rows?.length||traffic.rows?.length||pages.rows?.length||events.rows?.length),
    overview:{totals:{activeUsers,screenPageViews,sessions,newUsers,
    avgDuration:Math.round(duration),bounceRate:Number((bounce*100).toFixed(2))},dateSeries},
    trafficSources,topPages,events:[...bySource.values()].sort((a,b)=>b.leads-a.leads||b.clicks-a.clicks),
    timezone:summary.metadata?.timeZone||'Asia/Shanghai',
    limited:reports.some(r=>r.metadata?.subjectToThresholding||r.metadata?.dataLossFromOtherRow),
    eventsLimited:events.rowCount>(events.rows||[]).length}
}
