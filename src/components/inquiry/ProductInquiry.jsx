'use client'

import { useState } from 'react'
import WristSize from '@/app/collections/timing/WristSize'
import { LANTERN_MINIMUM_QUANTITY, LONG_LANTERN_SIZES, lanternSizeLabel } from '@/lib/lantern-specs'

const input = 'mt-1 block w-full rounded border border-stone-300 bg-white px-3 py-2'

export default function ProductInquiry({ kind, code, english, shape }) {
  const [status, setStatus] = useState('idle')
  const [reference, setReference] = useState(null)
  const bracelet = kind === 'bracelet'
  const minimumQuantity = bracelet ? 1 : LANTERN_MINIMUM_QUANTITY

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
        body: JSON.stringify({ ...values, kind, code, locale: english ? 'en' : 'zh' }),
      })
      if (!response.ok) throw new Error('Inquiry not saved')
      const result = await response.json()
      setReference(result.reference)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      {bracelet && <WristSize english={english} />}
      <details className="rounded-lg border border-stone-200 bg-stone-50 p-3">
        <summary className="cursor-pointer font-medium text-[#414936]">
          {english ? 'Request a quote' : '咨询此款'}
        </summary>
        {status === 'sent' ? (
          <p role="status" className="mt-3 text-sm">
            {english ? 'Inquiry received. We will reply by email.' : '询价已收到，我们会通过邮件回复。'} #{reference}
          </p>
        ) : (
          <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <label>{english ? 'Name' : '姓名'}<input name="name" autoComplete="name" required maxLength={100} className={input} /></label>
            <label>{english ? 'Email' : '邮箱'}<input name="email" type="email" autoComplete="email" required maxLength={254} className={input} /></label>
            <label>{english ? 'Quantity' : '数量'}<input name="quantity" type="number" defaultValue={minimumQuantity} min={minimumQuantity} max="100000" required className={input} /></label>
            {!bracelet && shape === 'long' && (
              <label>{english ? 'Standard size' : '常规尺寸'}
                <select name="sizeModel" className={input}>
                  <option value="">{english ? 'Select a size or leave a note' : '选择尺寸或在备注中说明'}</option>
                  {LONG_LANTERN_SIZES.map((size) => (
                    <option key={size.model} value={size.model}>{lanternSizeLabel(size, english)}</option>
                  ))}
                </select>
              </label>
            )}
            {!bracelet && shape !== 'long' && <label>{english ? 'Desired dimensions' : '所需尺寸'}<input name="dimensions" maxLength={100} placeholder={english ? 'e.g. 30 × 50 cm' : '例如 30 × 50 cm'} className={input} /></label>}
            <label>{english ? 'Destination country' : '收货国家或地区'}<input name="country" autoComplete="country-name" required maxLength={100} className={input} /></label>
            <label>{english ? 'Postal code (if applicable)' : '邮编（如适用）'}<input name="postalCode" autoComplete="postal-code" maxLength={30} className={input} /></label>
            <label className="sm:col-span-2">{english ? 'Notes (optional)' : '备注（选填）'}<textarea name="message" rows={2} maxLength={1500} className={input} /></label>
            <button type="submit" disabled={status === 'sending'} className="timing-button justify-self-start disabled:opacity-60">
              {status === 'sending' ? (english ? 'Sending…' : '提交中…') : (english ? 'Send inquiry' : '提交询价')}
            </button>
            {status === 'error' && <p role="alert" className="text-red-700">{english ? 'Could not send. Please try again.' : '提交失败，请重试。'}</p>}
          </div>
        )}
      </details>
    </form>
  )
}
