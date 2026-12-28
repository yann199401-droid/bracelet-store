'use client'
import { useState } from 'react'
import { styles, whatsapp } from '@/lib/sample-styles'
import { trackSavedLead } from '@/lib/web-analytics'
import { searchChannel, visitReceipt } from '@/lib/search-visit'

const input = 'mt-1 block w-full min-w-0 rounded border border-stone-400 bg-white p-3 text-base'
export default function TradeRequest({lang,c,path}) {
  const [counts,setCounts] = useState({})
  const [intent,setIntent] = useState('wholesale')
  const [country,setCountry] = useState('')
  const [status,setStatus] = useState('')
  const [reference,setReference] = useState(null)
  const items = styles.map(([id],i)=>({id,count:Number(counts[id]),name:c.models[i][0]})).filter(i=>i.count)
  const ready = items.length>0 && items.every(i=>Number.isInteger(i.count)&&i.count>=1&&i.count<=100000)
  const text = [c.chat,intent==='sample'?c.sample:c.bulk,...items.map(i=>i.count+' × '+i.name),country.trim() && c.country+' · '+country.trim(),c.closing].filter(Boolean).join('\n')
  async function submit(e) {
    e.preventDefault()
    if(status==='sending') return
    if(!ready) return setStatus('invalid')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setStatus('sending')
    try {
      const response = await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...data,kind:'incense',source:path,locale:lang,intent,items:items.map(({id,count})=>({id,count})),
          channel:searchChannel(),visitReceipt:visitReceipt()})})
      const result = await response.json()
      if(!response.ok || !result.success) throw Error()
      trackSavedLead(result,'incense_'+intent)
      setReference(result.reference)
    } catch { setStatus('failed') }
  }
  if(reference) return <p className="timing-card p-6" role="status">{c.success} #{reference}</p>
  return <form className="timing-card p-5 sm:p-8" onSubmit={submit}>
    <h2 className="mb-5 font-serif text-3xl">{c.form}</h2>
    <fieldset className="min-w-0" disabled={status==='sending'}>
      <legend>{c.kind}</legend>
      <div className="my-4 flex flex-wrap gap-4">{['wholesale','sample'].map(key=><label key={key}>
        <input name="intent" type="radio" value={key} checked={intent===key} onChange={()=>setIntent(key)}/> {key==='sample'?c.sample:c.bulk}
      </label>)}</div>
      <p className="mb-4 text-sm">{c.hint}</p>
      {styles.map(([id],i)=><label className="flex items-center justify-between gap-3 border-t py-2" key={id}>
        {c.models[i][0]}<input id={'qty-'+id} aria-label={c.quantity+' · '+c.models[i][0]} type="number" min="1" max="100000" inputMode="numeric"
          value={counts[id]||''} className="w-24 scroll-mt-44 shrink-0 rounded border border-stone-400 p-2" onChange={e=>setCounts({...counts,[id]:e.target.value})}/>
      </label>)}
      <div className="my-5 grid gap-4 sm:grid-cols-2">
        <label>{c.country}<input required name="country" autoComplete="country-name" maxLength={100} className={input} value={country} onChange={e=>setCountry(e.target.value)}/></label>
        <label>{c.zip}<input name="postalCode" autoComplete="postal-code" maxLength={20} className={input}/></label>
        <label>{c.name}<input required name="name" autoComplete="name" maxLength={100} className={input}/></label>
        <label>{c.email}<input required name="email" type="email" autoComplete="email" maxLength={254} className={input}/></label>
      </div>
      <label>{c.notes}<textarea name="message" maxLength={1500} rows={3} placeholder={c.placeholder} className={input}/></label>
      {status==='invalid' && !ready && <p role="alert">{c.warning}</p>}
      {status==='failed' && <p role="alert">{c.error}</p>}
      <button className="timing-button mt-5" disabled={status==='sending'}>{status==='sending'?c.sending:c.send}</button>
      {ready && <a className="timing-link mt-4 block" target="_blank" rel="noopener noreferrer" href={whatsapp(text)}>{c.wa} ↗</a>}
    </fieldset>
  </form>
}
