'use client'

import { useState } from 'react'
import { channelLabels, entryLabels, entryPages, focusChannels, promotionLink } from '@/lib/channels.mjs'

const percent=n=>Number.isFinite(n)?(100*n).toFixed(2)+'%':'—'
const shortLabels={'google-referral':'Google 引荐','chatgpt.com':'ChatGPT',facebook:'Facebook',outreach:'海外开发邮件'}
function observation(row){
  if(row.eligible==null||row.valid==null||row.matchedValid==null)return '统计不完整'
  if(row.valid>row.matchedValid)return (row.valid-row.matchedValid)+' 条有效询盘未匹配访问'
  if(row.inquiries>0&&!row.eligible)return '询盘未匹配访问'
  if(!row.eligible)return row.visits?'暂无可核对访问':'暂无归因访问'
  if(!row.inquiries)return '有访问，尚无询盘'
  if(!row.valid)return '暂无确认有效的询盘'
  return row.qualifiedVisits+' 次访问产生有效询盘'
}
function LinkPicker(){
  const [entry,setEntry]=useState('incense-samples')
  const [source,setSource]=useState('outreach')
  const [notice,setNotice]=useState('')
  const url=promotionLink(entry,source)
  async function copy(){
    try{
      await navigator.clipboard.writeText(url)
      setNotice('已复制链接')
    }catch{setNotice('请选中下方链接复制')}
  }
  return <details className="mt-4 border-t pt-4">
    <summary className="cursor-pointer text-sm font-semibold text-emerald-900">生成 Facebook 或海外开发邮件链接</summary>
    <div className="mt-3 flex flex-wrap gap-2 text-sm">
      <select className="min-h-11 rounded-lg border bg-white px-3" aria-label="推广渠道" value={source}
        onChange={e=>{setSource(e.target.value);setNotice('')}}>
        <option value="outreach">海外开发邮件</option><option value="facebook">Facebook 自然帖</option>
      </select>
      <select className="min-h-11 max-w-full rounded-lg border bg-white px-3" aria-label="推广落地页" value={entry}
        onChange={e=>{setEntry(e.target.value);setNotice('')}}>
        {entryPages.map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select>
      <button type="button" className="min-h-11 rounded-lg bg-emerald-900 px-4 text-white" onClick={copy}>复制链接</button>
      <span className="self-center" role="status">{notice}</span>
    </div>
    <p className="mt-3 select-all break-all rounded-lg bg-stone-50 p-3 font-mono text-xs">{url}</p>
    <p className="mt-2 text-xs leading-5 text-stone-600">仅在对应的站外渠道使用。Google 和 ChatGPT 按实际引荐或来源标记识别。复制链接不会发送邮件、发布帖子或计入访问。</p>
  </details>
}

export default function FocusChannels({data}){
  if(!data.funnel)return null
  const rows=focusChannels.map(c=>data.funnel.find(row=>row.channel===c)).filter(Boolean)
  const entries=data.entries?.slice().sort((a,b)=>b.qualifiedVisits-a.qualifiedVisits||b.eligible-a.eligible)
  return <section className="mb-6 min-w-0 rounded-lg bg-white p-5 text-gray-800 shadow">
    <h2 className="font-semibold">四个重点渠道 · 近 {data.days} 天</h2>
    <p className="my-2 text-sm leading-6 text-stone-600">询盘有效率按询盘条数计算。有效转化率按产生有效询盘的访问次数占可核对访问的比例计算，同一次访问只计一次。</p>
    <div className="overflow-x-auto">
      <table className="w-full whitespace-nowrap text-right text-sm tabular-nums">
        <thead className="bg-[#eff4f0]"><tr>{['渠道','访问','收到','有效','询盘有效率','有效转化访问 / 可核对访问','有效转化率','数据说明'].map(h=><th key={h} className="p-2 first:text-left last:text-left">{h}</th>)}</tr></thead>
        <tbody>{rows.map(r=><tr className="border-b border-stone-100" key={r.channel}>
          <th className="sticky left-0 bg-white px-2 py-3 text-left font-medium">{shortLabels[r.channel]}</th>
          <td className="p-2">{r.visits??'—'}</td><td className="p-2">{r.inquiries}</td>
          <td className="p-2 font-semibold text-emerald-900">{r.valid??'—'}</td><td className="p-2">{percent(r.quality)}</td>
          <td className="p-2">{r.qualifiedVisits??'—'} / {r.eligible??'—'}</td>
          <td className="p-2 font-semibold text-emerald-900">{percent(r.conversion)}</td>
          <td className="p-2 text-left text-xs text-stone-600">{observation(r)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="mt-3 text-xs leading-5 text-gray-600">Google 引荐不等同于自然搜索。Google 广告和标记为付费的 Meta 广告另列。开发邮件仅统计带 outreach / email 标记的访问，直接回信需在邮箱核对。来源缺失的访问不分摊给这四个渠道。</p>
    <h3 className="mb-2 mt-5 text-sm font-semibold">首次进入页面与有效转化</h3>
    {entries?.length ? <div className="max-h-72 overflow-auto">
      <table className="w-full whitespace-nowrap text-right text-sm tabular-nums">
        <thead className="sticky top-0 bg-stone-50"><tr>{['渠道 · 首次进入页面','可核对访问','匹配询盘','其中有效','有效转化访问','有效转化率'].map(h=><th className="p-2 first:text-left" key={h}>{h}</th>)}</tr></thead>
        <tbody>{entries.map(e=><tr key={e.channel+':'+e.entry} className="border-b">
          <th className="p-2 text-left font-medium">{channelLabels[e.channel]} · {entryLabels[e.entry]}</th>
          {[e.eligible,e.inquiries,e.valid,e.qualifiedVisits,percent(e.conversion)].map((value,i)=><td className="p-2" key={i}>{value??'—'}</td>)}
        </tr>)}</tbody>
      </table>
    </div>:<p className="text-sm text-stone-600">{entries?'本期四个渠道暂无可核对访问，历史询盘仍保留在上表。':'入口统计暂不可用。'}</p>}
    <LinkPicker/>
  </section>
}
