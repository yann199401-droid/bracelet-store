'use client'

import { trackSavedLead } from '@/lib/web-analytics'
import { searchChannel, visitReceipt } from '@/lib/search-visit'

import { useState } from 'react'

const labels = {
  zh: ['姓名', '邮箱', '想了解的款式、数量与收货地区', '提交询价', '询价已收到', '提交失败，请重试。'],
  en: ['Name', 'Email', 'Design, quantity and delivery destination', 'Send inquiry', 'Inquiry received', 'Could not send. Please try again.'],
  'zh-Hant': ['姓名', '電子郵件', '想了解的款式、數量與配送地區', '送出詢價', '已收到您的詢價', '送出失敗，請再試一次。'],
  th: ['ชื่อ', 'อีเมล', 'รุ่นที่สนใจ จำนวน และประเทศหรือพื้นที่จัดส่ง', 'ส่งคำขอใบเสนอราคา', 'เราได้รับคำขอของคุณแล้ว', 'ส่งคำขอไม่สำเร็จ กรุณาลองอีกครั้ง'],
}

const catalogLabels = {
  en: ['Quantity', 'Delivery country or region', 'Preferred bowl size (optional)', 'Incense stick diameter or coil size (optional)', 'Notes (optional)'],
  'zh-Hant': ['數量', '配送國家或地區', '偏好的頌缽尺寸（選填）', '線香香腳直徑或盤香尺寸（選填）', '備註（選填）'],
  th: ['จำนวน', 'ประเทศหรือพื้นที่จัดส่ง', 'ขนาดชามเสียงที่ต้องการ (ไม่บังคับ)', 'เส้นผ่านศูนย์กลางก้านธูปหรือขนาดธูปขด (ไม่บังคับ)', 'รายละเอียดเพิ่มเติม (ไม่บังคับ)'],
}

export default function PracticeInquiry({ locale, subject, catalog, shippingItems }) {
  const [status, setStatus] = useState('')
  const [reference, setReference] = useState(null)
  const [name, email, message, send, sent, failed] = labels[locale]

  const [quantity, country, bowlSize, incenseSize, notes] = catalogLabels[locale] || catalogLabels.en

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    const fields = { ...Object.fromEntries(new FormData(event.currentTarget)), channel: searchChannel(), visitReceipt: visitReceipt() }
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shippingItems
          ? { ...fields, kind: 'shipping', items: shippingItems, locale }
          : catalog ? { ...fields, ...catalog, kind: 'catalog', locale } : { ...fields, subject, locale }),
      })
      if (!response.ok) throw new Error('Inquiry not saved')
      const result = await response.json()
      trackSavedLead(result,shippingItems?'shipping':catalog?'catalog':'practice')
      setReference(result.reference)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') return <p role="status">{sent} #{reference}</p>

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">{name}
          <input name="name" required maxLength={100} autoComplete="name" className="chinese-input mt-1" />
        </label>
        <label className="block text-sm">{email}
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="chinese-input mt-1" />
        </label>
      </div>
      {catalog && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">{quantity}
              <input name="quantity" type="number" min={1} max={100000} step={1} required className="chinese-input mt-1" />
            </label>
            <label className="block text-sm">{country}
              <input name="country" required maxLength={100} autoComplete="country-name" className="chinese-input mt-1" />
            </label>
          </div>
          <label className="block text-sm">{catalog.collection === 'singing-bowls' ? bowlSize : incenseSize}
            <input name="dimensions" maxLength={150} className="chinese-input mt-1" />
          </label>
        </>
      )}
      {shippingItems && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">{country}
            <input name="country" required maxLength={100} autoComplete="country-name" className="chinese-input mt-1" />
          </label>
          <label className="block text-sm">Postal code (if applicable)
            <input name="postalCode" maxLength={30} autoComplete="postal-code" className="chinese-input mt-1" />
          </label>
        </div>
      )}
      <label className="block text-sm">{catalog || shippingItems ? notes : message}
        <textarea name="message" required={!catalog && !shippingItems} maxLength={shippingItems ? 1500 : catalog ? 2400 : 3000} rows={3} className="chinese-input mt-1" />
      </label>
      {status === 'failed' && <p role="alert" className="text-sm text-red-700">{failed}</p>}
      <button className="timing-button disabled:opacity-60" disabled={status === 'sending'}>{send}</button>
    </form>
  )
}
