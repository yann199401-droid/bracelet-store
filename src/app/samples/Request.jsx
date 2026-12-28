'use client'
import { useState } from 'react'
import { styles, whatsapp } from '@/lib/sample-styles'
import { trackSavedLead } from '@/lib/web-analytics'
import { searchChannel, visitReceipt } from '@/lib/search-visit'

const input='block mt-2 w-full rounded border border-stone-400 bg-white p-3 text-base'
export default function Request({initial, wholesale, source = '/samples'}) {
  const [intent,setIntent]=useState(wholesale?'wholesale':'sample')
  const [counts,setCounts]=useState({[initial]:'1'})
  const [state,setState]=useState('')
  const [country,setCountry]=useState('')
  const selected=styles.filter(([key])=>Object.hasOwn(counts,key))
  const items=selected.map(([id])=>({id,count:Number(counts[id])}))
  const ready=items.length>0 && items.every(i=>Number.isInteger(i.count)&&i.count>0&&i.count<=100000)
  const text='Hello MyZenBeads, could you confirm '+(intent==='sample'?'sample availability and cost':'wholesale prices and minimums')+' for '+selected.map(([id,name])=>name+' × '+counts[id]).join(', ')+(country.trim()?' for delivery to '+country.trim():'')+'? Please include freight and lead time.'
  async function submit(event) {
    event.preventDefault()
    if(!ready || state==='sending') return
    const fields=Object.fromEntries(new FormData(event.currentTarget))
    setState('sending')
    try {
      const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...fields,source,intent,items,kind:'incense',locale:'en',channel:searchChannel(),visitReceipt:visitReceipt()})})
      const result=await res.json()
      if(!res.ok || !result.success) throw Error()
      trackSavedLead(result,'incense_'+intent)
      setState('Received · #'+result.reference)
    } catch {setState('failed')}
  }
  if(state.startsWith('Received')) return <p role="status" className="timing-card p-6">{state}. We’ll follow up by email. No payment has been taken.</p>
  return <form onSubmit={submit} className="timing-card p-5 sm:p-8">
    <fieldset disabled={state==='sending'}>
      <legend className="text-2xl">What would you like to request?</legend>
      <div className="my-5 flex flex-wrap gap-6">{['sample','wholesale'].map(v=><label key={v}>
        <input type="radio" name="intent" checked={intent===v} onChange={()=>setIntent(v)} value={v}/> {v==='sample'?'Sample availability':'Wholesale pricing'}</label>)}</div>
      {styles.map(([key,name])=><div key={key} className="flex min-h-16 items-center justify-between gap-3 border-t border-stone-200 py-2">
        <label><input type="checkbox" checked={Object.hasOwn(counts,key)} onChange={e=>{
          const next={...counts}
          if(e.target.checked) next[key]='1'
          else delete next[key]
          setCounts(next)
        }}/> {name}</label>
        {Object.hasOwn(counts,key) && <input className="w-24 rounded border p-2" type="number" required aria-label={name+' quantity'} value={counts[key]} min="1" max="100000" onChange={e=>setCounts({...counts,[key]:e.target.value})}/>}
      </div>)}
      <p className="mb-5 text-sm text-stone-600">{ready?'Enter your preferred quantity for each style. Minimums are confirmed by email.':'Select a style and enter a positive whole quantity.'}</p>
      <label>Delivery country or region<input required name="country" value={country} onChange={e=>setCountry(e.target.value)} autoComplete="country-name" maxLength={100} className={input}/></label>
      {ready && <a target="_blank" rel="noopener noreferrer" className="timing-link my-5 inline-block" href={whatsapp(text)}>Continue on WhatsApp ↗</a>}
      <h3 className="my-4 text-xl">Or request a quote by email</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Name<input name="name" autoComplete="name" maxLength={100} required className={input}/></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required className={input}/></label>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label>City and state (optional)<input name="city" maxLength={100} className={input}/></label>
        <label>ZIP or postal code (optional)<input name="postalCode" autoComplete="postal-code" maxLength={20} className={input}/></label>
      </div>
      <p className="mt-2 text-sm text-stone-600">These help us estimate shipping. No street address needed.</p>
      <label className="my-4 block">Notes (optional)<textarea className={input} name="message" maxLength={1500} placeholder="Tray size, stick diameter or packaging needs"/></label>
      <button className="timing-button disabled:opacity-50" disabled={!ready || state==='sending'}>{state==='sending'?'Sending…':intent==='sample'?'Check sample availability':'Request wholesale pricing'}</button>
      {state==='failed' && <p role="alert">We couldn’t confirm your request. Check your details or contact us on WhatsApp.</p>}
    </fieldset>
  </form>
}
