'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { searchChannel, visitCounted } from '@/lib/search-visit'
import { standardDispatch, standardMinimum } from '@/lib/standard-lanterns.mjs'
import { sizeText } from '@/lib/standard-copy.mjs'

const input = 'block w-full min-w-0 rounded-md border border-stone-400 bg-white p-3 text-base'
export default function StandardQuote({product:p,lang,c,colors,name}) {
  const [sku,setSku]=useState(p.variants[0].sku)
  const [color,setColor]=useState(p.stockColors?.[0]||'')
  const [design,setDesign]=useState(p.patternOptions[0])
  const [query,setQuery]=useState('')
  const [quantity,setQuantity]=useState(String(standardMinimum))
  const [status,setStatus]=useState('')
  const [reference,setReference]=useState(null)
  const sending=useRef(false)
  const [page,setPage]=useState(0)
  const results=p.patternOptions.filter(o=>o.code.includes(query.trim().toUpperCase()))
  const picture=design?.image||p.image
  const variant=p.variants.find(v=>v.sku===sku)
  const dispatch=standardDispatch(Number(quantity))
  const summary=[sku,sizeText(variant),colors[color],design?.code].filter(Boolean).join(' · ')
  async function submit(e){
    e.preventDefault()
    if(sending.current || dispatch==='belowMinimum')return
    sending.current=true
    const fields=Object.fromEntries(new FormData(e.currentTarget))
    setStatus('sending')
    try {
      const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...fields,kind:'standard-lantern',locale:lang,code:p.code,sku,color,
          pattern:design?.code||'',quantity:Number(quantity),channel:searchChannel(),counted:visitCounted()})})
      const data=await res.json()
      if(!res.ok||!data.success||!data.reference)throw Error()
      setReference(data.reference)
    } catch {sending.current=false;setStatus('error')}
  }
  return <div className="my-8 grid items-start gap-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:gap-12">
    <div className="lg:sticky lg:top-24">
      <a href={picture} target="_blank" rel="noopener noreferrer" className="timing-card relative block h-[min(42vh,380px)] lg:h-[min(55vh,510px)]">
        <Image fill priority sizes="(max-width: 1023px) 90vw, 460px" className="object-contain" src={picture} alt={name+' '+(design?.code||p.code)}/>
      </a>
      <div className="mt-3 flex flex-wrap justify-between gap-3 text-sm"><span>{design?.code||p.code}</span>
        <a className="timing-link" href={picture} target="_blank" rel="noopener noreferrer">{c.zoom} ↗</a></div>
      {p.detail && <a className="mt-3 inline-block" href={p.detail} target="_blank" rel="noopener noreferrer"><Image width={90} height={90} alt={name+' · '+colors.Green} src={p.detail}/></a>}
      {p.code==='LPB' && <p className="mt-3 text-sm">{c.mix}</p>}
    </div>
    <div className="min-w-0">
      {design && <section className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl">{c.pattern} · {design.code}</h2>
          <label className="text-sm">{c.search}<input type="search" className="ml-2 w-32 rounded-md border border-stone-400 p-2 text-base"
            placeholder={p.patternOptions[0].code} value={query} onChange={e=>{setPage(0);setQuery(e.target.value);const exact=p.patternOptions.find(o=>o.code===e.target.value.trim().toUpperCase());if(exact)setDesign(exact)}}/></label>
        </div>
        <p className="my-3 text-sm leading-6">{c.ref}</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {results.slice(page*12,page*12+12).map(o=><button key={o.code} type="button"
            aria-pressed={design.code===o.code} onClick={()=>setDesign(o)}
            className="rounded-lg border-2 border-transparent bg-white p-1 text-xs aria-[pressed=true]:border-[#45594a]">
            <Image width={144} height={144} loading="lazy" src={o.image} alt={name+' '+o.code} className="mb-1 aspect-square w-full object-contain"/>{o.code}
          </button>)}
        </div>
        {results.length? <div className="mt-3 flex items-center justify-between">
          <button type="button" className="timing-button-secondary disabled:opacity-40" disabled={!page} onClick={()=>setPage(page-1)}>←</button>
          <span aria-live="polite">{page+1} / {Math.ceil(results.length/12)} · {results.length}</span>
          <button type="button" className="timing-button-secondary disabled:opacity-40" disabled={(page+1)*12>=results.length} onClick={()=>setPage(page+1)}>→</button>
        </div>:<p role="status">{c.none}</p>}
      </section>}
      <section id="quote" className="timing-card scroll-mt-24 p-5 sm:p-7">
        <h2 className="mb-4 font-serif text-2xl">{c.request}</h2>
        {reference?<p role="status">{c.sent} #{reference}</p>:<form onSubmit={submit}>
          <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2" disabled={status==='sending'}>
            <label>{c.size}<select className={input} value={sku} onChange={e=>setSku(e.target.value)}>
              {p.variants.map(v=><option key={v.sku} value={v.sku}>{sizeText(v)}</option>)}
            </select></label>
            {p.stockColors && <label>{c.color}<select className={input} value={color} onChange={e=>setColor(e.target.value)}>
              {p.stockColors.map(v=><option key={v} value={v}>{colors[v]}</option>)}</select></label>}
            <label>{c.quantity}<input className={input} type="number" min={standardMinimum} step="1" required value={quantity} onChange={e=>setQuantity(e.target.value)}/></label>
            <label>{c.lighting}<select className={input} name="lighting">{['ask','yes','no'].map(v=><option key={v} value={v}>{c[v]}</option>)}</select></label>
            <label>{c.country}<input className={input} name="country" required autoComplete="country-name" maxLength={100}/></label>
            <label>{c.zip}<input className={input} name="postalCode" autoComplete="postal-code" maxLength={24}/></label>
            <label>{c.date}<input className={input} name="arrival" type="date"/></label>
            <label>{c.name}<input className={input} required name="name" autoComplete="name" maxLength={100}/></label>
            <label>{c.email}<input className={input} required name="email" type="email" autoComplete="email" maxLength={254}/></label>
            <label className="sm:col-span-2">{c.notes}<textarea className={input} name="message" rows={3} maxLength={1500}/></label>
            <div aria-live="polite" className="rounded-lg bg-[#f1f3eb] p-4 text-sm leading-6 sm:col-span-2">
              <b>{summary} × {quantity}</b><p>{c[dispatch]}</p>
              {design && <a href={picture} target="_blank" rel="noopener noreferrer" className="timing-link">{c.zoom} · {design.code} ↗</a>}
            </div>
            {status==='error' && <p role="alert" className="sm:col-span-2">{c.error}</p>}
            <button type="submit" className="timing-button disabled:opacity-50 sm:col-span-2" disabled={dispatch==='belowMinimum'||!!(design&&!results.some(o=>o.code===design.code))}>{status==='sending'?c.sending:c.request}</button>
          </fieldset>
        </form>}
      </section>
    </div>
  </div>
}
