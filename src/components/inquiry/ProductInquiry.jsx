'use client'

import { trackSavedLead } from '@/lib/web-analytics'
import { searchChannel, visitReceipt } from '@/lib/search-visit'

import { traditional } from '@/lib/traditional'

import { useEffect, useState } from 'react'
import WristSize from '@/app/collections/timing/WristSize'
import { flowerGuidePath } from '@/lib/seo'
import { LANTERN_MINIMUM_QUANTITY, LONG_LANTERN_SIZES, lanternSizeLabel } from '@/lib/lantern-specs'

const input = 'mt-1 block w-full rounded border border-stone-300 bg-white px-3 py-2'

export default function ProductInquiry({ kind, code, english, shape, language, source }) {
  const [status, setStatus] = useState('idle')
  const [reference, setReference] = useState(null)
  const bracelet = kind === 'bracelet'
  const minimumQuantity = bracelet ? 1 : LANTERN_MINIMUM_QUANTITY

  useEffect(() => {
    if (bracelet) return
    function revealInquiry() {
      if (window.location.hash !== '#bulk-inquiry') return
      const section = document.getElementById('bulk-inquiry')
      const details = section?.querySelector('details')
      if (details) {
        details.open = true
        section.scrollIntoView({ block: 'start' })
      }
    }
    revealInquiry()
    window.addEventListener('hashchange', revealInquiry)
    return () => window.removeEventListener('hashchange', revealInquiry)
  }, [bracelet, code])

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, channel: searchChannel(), visitReceipt: visitReceipt(), kind, code, locale: language || (english ? 'en' : 'zh-Hant'), source }),
      })
      if (!response.ok) throw new Error('Inquiry not saved')
      const result = await response.json()
      trackSavedLead(result,kind)
      setReference(result.reference)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      {bracelet && <WristSize english={english} language={language} />}
      <details open={(source === '/wholesale' || source === '/wholesale/restaurants' || source === flowerGuidePath || source === 'outreach' || source === '/products/lanterns/bulk-order-sheet') || undefined} className="rounded-lg border border-stone-200 bg-stone-50 p-3">
        <summary className="cursor-pointer font-medium text-[#414936]">
          {english ? 'Request a quote' : traditional('咨询此款', language)}
        </summary>
        {status === 'sent' ? (
          <p role="status" className="mt-3 text-sm">
            {english ? 'Inquiry received. We will reply by email.' : traditional('询价已收到，我们会通过邮件回复。', language)} #{reference}
          </p>
        ) : (
          <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <label>{english ? 'Name' : '姓名'}<input name="name" autoComplete="name" required maxLength={100} className={input} /></label>
            <label>{english ? 'Email' : traditional('邮箱', language)}<input name="email" type="email" autoComplete="email" required maxLength={254} className={input} /></label>
            <label>{english ? 'Quantity' : traditional('数量', language)}<input name="quantity" type="number" defaultValue={minimumQuantity} min={minimumQuantity} max="100000" required className={input} /></label>
            {!bracelet && shape === 'long' && (
              <label>{english ? 'Standard size' : traditional('常规尺寸', language)}
                <select name="sizeModel" className={input}>
                  <option value="">{english ? 'Select a size or leave a note' : traditional('选择尺寸或在备注中说明', language)}</option>
                  {LONG_LANTERN_SIZES.map((size) => (
                    <option key={size.model} value={size.model}>{lanternSizeLabel(size, english)}</option>
                  ))}
                </select>
              </label>
            )}
            {!bracelet && shape !== 'long' && <label>{english ? 'Desired dimensions' : '所需尺寸'}<input name="dimensions" maxLength={100} placeholder={english ? 'e.g. 30 × 50 cm' : '例如 30 × 50 cm'} className={input} /></label>}
            <label>{english ? 'Destination country' : traditional('收货国家或地区', language)}<input name="country" autoComplete="country-name" required maxLength={100} className={input} /></label>
            <label>{english ? 'Postal code (if applicable)' : traditional('邮编（如适用）', language)}<input name="postalCode" autoComplete="postal-code" maxLength={30} className={input} /></label>
            <label className="sm:col-span-2">{english ? 'Notes (optional)' : traditional('备注（选填）', language)}<textarea name="message" rows={2} maxLength={1500} className={input} /></label>
            <button type="submit" disabled={status === 'sending'} className="timing-button justify-self-start disabled:opacity-60">
              {status === 'sending' ? (english ? 'Sending…' : '提交中…') : (english ? 'Send inquiry' : traditional('提交询价', language))}
            </button>
            {status === 'error' && <p role="alert" className="text-red-700">{english ? 'Could not send. Please try again.' : traditional('提交失败，请重试。', language)}</p>}
          </div>
        )}
      </details>
    </form>
  )
}
