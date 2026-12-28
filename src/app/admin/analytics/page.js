'use client'

import { reportUrl, propertyNumber } from '@/lib/analytics-config.mjs'
import FocusChannels from './FocusChannels'
import { channelLabels } from '@/lib/channels.mjs'
import { useState, useEffect } from 'react'

export default function AdminAnalytics() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [days, setDays] = useState(28)
  const [activeTab, setActiveTab] = useState('ga4')
  const [all,setAll]=useState(false)
  const percent=n=>Number.isFinite(n)?(n*100).toFixed(2)+'%':'—'
  const gap=data?.funnel?.reduce((n,r)=>n+(r.matchedValid!=null?r.valid-r.matchedValid:0),0)

  const loadData = (signal) => {
    setLoading(true)
    setData(null)
    fetch(`/api/admin/analytics?days=${days}`,{signal})
      .then(r => {
        if (!r.ok) throw new Error()
        return r.json()
      })
      .then(setData)
      .catch(() => { if (!signal?.aborted) setData(null) })
      .finally(() => { if (!signal?.aborted) setLoading(false) })
  }

  useEffect(() => {
    const controller = new AbortController()
    loadData(controller.signal)
    return () => controller.abort()
  }, [days])

  const maxUsers = data?.ga4?.overview?.dateSeries
    ? Math.max(...data.ga4.overview.dateSeries.map(d => d.users), 1)
    : 1

  const maxScClicks = data?.searchConsole?.topQueries
    ? Math.max(...data.searchConsole.topQueries.map(q => q.clicks), 1)
    : 1

  const formatDuration = (sec) => {
    if (!sec) return '0s'
    const m = Math.floor(sec / 60)
    const s = Math.round(sec % 60)
    return m > 0 ? `${m}m${s}s` : `${s}s`
  }

  const formatNumber = (n) => {
    if (!n) return '0'
    if (n >= 10000) return (n / 10000).toFixed(1) + '万'
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
    return n.toLocaleString()
  }

  if (loading) {
    return <div className="text-gray-500 py-12 text-center">加载数据中...</div>
  }

  if (!data) return <button onClick={() => loadData()}>无法读取后台数据，点击重试</button>
  const ga4 = data?.ga4
  const sc = data?.searchConsole

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">数据面板</h1>
        <div className="flex gap-1">
          {[7, 28, 90].map(d => (
            <button key={d} onClick={() => setDays(d)}
              className={`px-3 py-1.5 text-xs rounded transition-colors ${days === d
                ? 'bg-chinese-red text-white'
                : 'bg-white border text-gray-600 hover:bg-gray-50'}`}>
              近{d}天
            </button>
          ))}
        </div>
      </div>

      <section className="mb-6 rounded-lg bg-white p-5 text-gray-800 shadow">
        <h2 className="mb-4 font-semibold">近 {days} 天收到的询价与留言</h2>
        {data?.inquiries ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-6">
          {[['全部','total'],['未读','unread'],['已回复','replied'],['人工确认有效','valid'],['Google 引荐','google'],['ChatGPT 来源','chatgpt']].map(([label,key])=>
            <div key={key}><p className="text-sm text-gray-600">{label}</p><strong className="text-xl">{data.inquiries[key] ?? '—'}</strong></div>)}
        </div> : <p>询价统计暂不可用。</p>}
        <p className="my-3 text-xs text-gray-600">{data.period && `${data.period.from} 至 ${data.period.through}（UTC，含今天），已排除归档。 `}来源按同一标签页内 30 分钟的引荐或标记统计，无引荐信息的访问归入直接访问或来源未知。旧版无标签的询盘归入历史来源缺失。Google 引荐可能包含其他 Google 服务，不能直接换算成自然搜索转化率。</p>
        <a className="mr-5 underline" href="/admin/inquiries">查看询价</a>
        <a className="underline" href="https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Amyzenbeads.com">Google 排名和搜索词</a>
      </section>
      <FocusChannels data={data}/>
      <section className="mb-6 rounded-lg bg-white p-5 text-gray-800 shadow">
        <div className="mb-4 flex flex-wrap justify-between gap-2">
          <h2 className="font-semibold">渠道与有效询盘 · 近 {days} 天</h2>
          <button className="text-sm underline" onClick={()=>setAll(!all)}>{all?'只看有数据的渠道':'查看所有渠道'}</button>
        </div>
        {data.funnel ? <>
          <div className="overflow-x-auto"><table className="w-full whitespace-nowrap text-right text-sm tabular-nums">
            <thead className="bg-stone-50"><tr>{['渠道','全部访问','收到询盘','确认有效','询盘有效率','可核对访问','询盘转化率','有效转化访问','有效转化率'].map(h=><th className="p-2 first:text-left" key={h}>{h}</th>)}</tr></thead>
            <tbody>{data.funnel.filter(r=>all||r.visits||r.inquiries).sort((a,b)=>b.valid-a.valid||b.inquiries-a.inquiries||b.visits-a.visits).map(r=>
              <tr key={r.channel} className="border-t">
                <th className="sticky left-0 bg-white p-2 text-left font-medium">{channelLabels[r.channel]||'历史来源缺失'}</th>
                {[r.visits,r.inquiries,r.valid,percent(r.quality),r.eligible,percent(r.submissionRate),r.qualifiedVisits,percent(r.conversion)].map((v,i)=>
                  <td key={i} className={i===7||i===2?'p-2 font-semibold text-emerald-800':'p-2'}>{v??'—'}</td>)}
              </tr>)}</tbody>
          </table></div>
          {!data.funnel.some(r=>r.inquiries||r.visits)&&<p className="py-3 text-sm">本期暂无访问或询盘记录。</p>}
          <div className="mt-4 space-y-1 text-xs leading-5 text-gray-600">
            <p>询盘有效率 = 人工确认有效的询盘数 ÷ 未归档询盘数。新旧询盘都计入。</p>
            <p>询盘转化率和有效转化率分别按提交过询盘、产生过有效询盘的访问数 ÷ 本期可核对访问数计算。同一访问只算一次。仅统计新版上线后带凭证且访问与询盘都在本期的记录。</p>
            <p>“—”表示分母为零或数据不足。{gap>0 && <strong className="text-amber-800">有 {gap} 条有效询盘无法匹配本期访问，已保留在有效数中。</strong>}</p>
          </div>
        </> : <p>渠道统计暂不可用。</p>}
      </section>
      <p className="mb-6 text-sm text-gray-700">
        <a className="underline" target="_blank" rel="noopener noreferrer" href={reportUrl}>打开 MyZenBeads GA4 报表 · {propertyNumber} ↗</a>
        <span className="mt-2 block">GA4 统计同意分析的访客。generate_lead 表示询盘已保存，contact_click 仅表示点击联系方式。人工确认有效以本站后台为准。</span>
      </p>
      {/* Tab switcher */}
      <div className="flex gap-4 mb-6 border-b">
        <button onClick={() => setActiveTab('ga4')}
          className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'ga4'
            ? 'border-chinese-red text-chinese-red'
            : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
          Google Analytics
        </button>
        <button onClick={() => setActiveTab('sc')}
          className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'sc'
            ? 'border-chinese-red text-chinese-red'
            : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
          Search Console
        </button>
      </div>

      {activeTab === 'ga4' && ga4?.overview && (
        <>
          <section className="mb-5 rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-emerald-950">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">实时概览 · 最近 30 分钟</h2>
              <button className="min-h-10 text-sm underline underline-offset-4" onClick={()=>loadData()}>刷新数据</button>
            </div>
            {data.realtime ? <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 text-sm">
              <span>活跃用户 <strong className="text-2xl">{data.realtime.users}</strong></span>
              <span>页面浏览 <strong className="text-2xl">{data.realtime.views}</strong></span>
              <span className="text-xs">北京时间 {new Date(data.realtime.asOf).toLocaleTimeString('zh-CN',{timeZone:'Asia/Shanghai'})} 读取 · 缓存 30 秒</span>
            </div> : <p className="text-sm">暂时无法读取实时数据，仍可查看下方周期报表。</p>}
          </section>
          <h2 className="mb-1 font-semibold">周期报表 · 近 {days} 天</h2>
          <p className="mb-3 text-xs leading-5 text-gray-600">已连接 GA4 · 近 {days} 天（{ga4.timezone}，含今天） · {new Date(ga4.asOf).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'})} 读取（北京时间）。GA4 处理可能有延迟，站内统计使用 UTC 且覆盖范围不同。{ga4.limited?'部分数据可能受阈值或汇总限制。':''}</p>
          {!ga4.hasRows && <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">GA4 尚未返回本期明细。实时访问可能还在处理中，不能据此判断本期没有访客。</p>}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            {[
              { label: '活跃用户', value: formatNumber(ga4.overview.totals.activeUsers), color: 'bg-blue-50 text-blue-700 border-blue-200' },
              { label: '页面浏览', value: formatNumber(ga4.overview.totals.screenPageViews), color: 'bg-green-50 text-green-700 border-green-200' },
              { label: '会话数', value: formatNumber(ga4.overview.totals.sessions), color: 'bg-purple-50 text-purple-700 border-purple-200' },
              { label: '新用户', value: formatNumber(ga4.overview.totals.newUsers), color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
              { label: '跳出率', value: ga4.overview.totals.bounceRate + '%', color: 'bg-orange-50 text-orange-700 border-orange-200' },
              { label: '平均时长', value: formatDuration(ga4.overview.totals.avgDuration), color: 'bg-teal-50 text-teal-700 border-teal-200' },
            ].map(card => (
              <div key={card.label} className={`rounded-lg border p-3 ${card.color}`}>
                <p className="text-xs opacity-70 mb-1">{card.label}</p>
                <p className="text-xl font-bold">{ga4.hasRows?card.value:'—'}</p>
              </div>
            ))}
          </div>

          {/* Daily trend chart */}
          {ga4.overview.dateSeries.length > 0 && (
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <h3 className="text-sm font-bold text-gray-700 mb-3">每日活跃用户趋势</h3>
              <div className="flex items-end gap-[2px] h-32 overflow-x-auto">
                {ga4.overview.dateSeries.map((d, i) => (
                  <div key={i} className="flex-1 min-w-[8px] h-full justify-end flex flex-col items-center group relative">
                    <div className="w-full bg-chinese-red/70 rounded-t relative" title={d.date+" · "+d.users+" 人 · "+d.sessions+" 次会话 · "+d.pageViews+" 次浏览"}
                      style={{ height: `${(d.users / maxUsers) * 100}%`, minHeight: d.users > 0 ? '4px' : '0' }}>

                    </div>
                    {/* Tooltip */}
                    <div className="absolute bottom-full mb-1 hidden group-hover:block bg-gray-900 text-white text-[10px]
                      px-2 py-1 rounded whitespace-nowrap z-10">
                      {d.date.slice(5)}: {d.users} 用户
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <section className="mb-6 rounded-lg bg-white p-4 shadow">
            <h3 className="font-semibold">GA4 来源、媒介与推广活动</h3>
            <p className="my-2 text-xs text-gray-600">按会话量显示前 30 组。互动率为互动会话数占会话数的比例。</p>
            {ga4.trafficSources.length ? <div className="max-h-80 overflow-auto"><table className="w-full whitespace-nowrap text-right text-sm">
              <thead className="sticky top-0 bg-stone-50"><tr>{['来源 / 媒介','推广活动','会话','用户','浏览','互动率'].map(h=><th key={h} className="p-2 first:text-left">{h}</th>)}</tr></thead>
              <tbody>{ga4.trafficSources.map((s,i)=><tr key={i} className="border-t">
                {[s.source,s.campaign,s.sessions,s.users,s.pageViews,percent(s.sessions?s.engaged/s.sessions:null)].map((v,j)=><td className="p-2 first:text-left" key={j}>{v}</td>)}
              </tr>)}</tbody>
            </table></div> : <p className="py-2 text-sm">本期尚无来源数据。</p>}
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="rounded-lg bg-white p-4 shadow">
              <h3 className="mb-3 text-sm font-bold">GA4 联系与询盘事件</h3>
              {ga4.events.length ? <div className="max-h-72 overflow-auto"><table className="w-full whitespace-nowrap text-right text-sm">
                <thead><tr><th className="text-left">来源 / 媒介</th><th>联系点击</th><th>询盘保存</th></tr></thead>
                <tbody>{ga4.events.map(r=><tr className="border-t" key={r.source}><td className="py-2 text-left">{r.source}</td><td>{r.clicks}</td><td>{r.leads}</td></tr>)}</tbody>
              </table></div>:<p className="text-sm text-gray-600">本期尚无 GA4 联系点击或询盘保存事件。</p>}
              {ga4.eventsLimited&&<p className="text-xs">仅显示事件数最高的 500 组。</p>}
            </div>
            {/* GA4 Top pages */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-sm font-bold text-gray-700 mb-3">热门页面 · 浏览次数</h3>
              {ga4.topPages?.length > 0 ? (
                <div className="space-y-1 max-h-[300px] overflow-y-auto">
                  {ga4.topPages.map((p, i) => (
                    <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                      <span className="text-xs text-gray-600 truncate flex-1">{p.path}</span>
                      <span className="text-xs text-gray-400 ml-2 w-16 text-right">{formatNumber(p.pageViews)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-xs py-4 text-center">暂无页面数据</p>
              )}
            </div>
          </div>
        </>
      )}

      {activeTab === 'ga4' && !ga4?.overview && (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-400">
          {data.analyticsStatus==='missing-property' ? '当前报表配置与 MyZenBeads 媒体资源不匹配，已停止读取。' :
            data.analyticsStatus==='production-only' ? '仅在正式网站读取 GA4。' :
            data.analyticsStatus==='identity-error' ? 'Google 短期身份验证失败，请检查生产环境身份池和服务账号绑定。' :
            data.analyticsStatus==='permission-denied' ? 'GA4 拒绝读取，请检查服务账号在此媒体资源的查看权限及 Data API 是否启用。' :
            data.analyticsStatus==='quota' ? 'GA4 报表配额暂时用尽，请稍后重试。' :
            '暂时无法读取 GA4 数据，请检查媒体资源和服务账号的查看权限。'}
          <button className="mx-3 text-gray-700 underline" onClick={()=>loadData()}>重新读取</button>
        </div>
      )}

      {activeTab === 'sc' && (
        <>
          {/* Search Console metric cards */}
          {sc?.performance?.totals && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { label: '总点击', value: formatNumber(sc.performance.totals.clicks), color: 'bg-blue-50 text-blue-700 border-blue-200' },
                { label: '总展示', value: formatNumber(sc.performance.totals.impressions), color: 'bg-green-50 text-green-700 border-green-200' },
                { label: '平均 CTR', value: sc.performance.totals.ctr + '%', color: 'bg-purple-50 text-purple-700 border-purple-200' },
                { label: '平均排名', value: sc.performance.totals.position, color: 'bg-orange-50 text-orange-700 border-orange-200' },
              ].map(card => (
                <div key={card.label} className={`rounded-lg border p-3 ${card.color}`}>
                  <p className="text-xs opacity-70 mb-1">{card.label}</p>
                  <p className="text-xl font-bold">{card.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Top queries */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-sm font-bold text-gray-700 mb-3">热门搜索词</h3>
              {sc?.topQueries?.length > 0 ? (
                <div className="space-y-2">
                  {sc.topQueries.map((q, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-3 text-right">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs text-gray-700 truncate">{q.query}</span>
                          <span className="text-xs text-gray-400 ml-2">{q.clicks} / {formatNumber(q.impressions)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-gray-400">
                          <span>CTR {q.ctr}%</span>
                          <span>·</span>
                          <span>排名 {q.position}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-1 mt-1">
                          <div className="bg-chinese-red rounded-full h-1 transition-all"
                            style={{ width: `${(q.clicks / maxScClicks) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-xs py-4 text-center">暂无搜索词数据</p>
              )}
            </div>

            {/* Search Console top pages */}
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="text-sm font-bold text-gray-700 mb-3">搜索表现最佳页面</h3>
              {sc?.topPages?.length > 0 ? (
                <div className="space-y-1 max-h-[400px] overflow-y-auto">
                  <div className="flex items-center text-[10px] text-gray-400 pb-1 border-b">
                    <span className="flex-1">页面</span>
                    <span className="w-10 text-right">点击</span>
                    <span className="w-14 text-right">展示</span>
                    <span className="w-10 text-right">CTR</span>
                    <span className="w-10 text-right">排名</span>
                  </div>
                  {sc.topPages.map((p, i) => (
                    <div key={i} className="flex items-center text-xs py-1.5 border-b border-gray-50 last:border-0">
                      <span className="flex-1 truncate text-gray-600">{p.page}</span>
                      <span className="w-10 text-right text-gray-500">{p.clicks}</span>
                      <span className="w-14 text-right text-gray-500">{formatNumber(p.impressions)}</span>
                      <span className="w-10 text-right text-gray-500">{p.ctr}%</span>
                      <span className="w-10 text-right text-gray-500">{p.position}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-xs py-4 text-center">暂无搜索页面数据</p>
              )}
            </div>
          </div>

          {!sc?.performance?.totals && !sc?.topQueries && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-400">
              Search Console 数据不可用，请检查配置
            </div>
          )}
        </>
      )}
    </div>
  )
}
