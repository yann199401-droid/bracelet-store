'use client'

import { useState } from 'react'

const labels = {
  zh: ['姓名', '邮箱', '想了解的款式、数量与收货地区', '提交询价', '询价已收到', '提交失败，请重试。'],
  en: ['Name', 'Email', 'Design, quantity and delivery destination', 'Send inquiry', 'Inquiry received', 'Could not send. Please try again.'],
  'zh-Hant': ['姓名', '電子郵件', '想了解的款式、數量與配送地區', '送出詢價', '已收到您的詢價', '送出失敗，請再試一次。'],
  th: ['ชื่อ', 'อีเมล', 'รุ่นที่สนใจ จำนวน และประเทศหรือพื้นที่จัดส่ง', 'ส่งคำขอใบเสนอราคา', 'เราได้รับคำขอของคุณแล้ว', 'ส่งคำขอไม่สำเร็จ กรุณาลองอีกครั้ง'],
}

export default function PracticeInquiry({ locale, subject }) {
  const [status, setStatus] = useState('')
  const [name, email, message, send, sent, failed] = labels[locale]

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, subject }),
      })
      if (!response.ok) throw new Error('Inquiry not saved')
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') return <p role="status">{sent}</p>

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
      <label className="block text-sm">{message}
        <textarea name="message" required maxLength={3000} rows={3} className="chinese-input mt-1" />
      </label>
      {status === 'failed' && <p role="alert" className="text-sm text-red-700">{failed}</p>}
      <button className="timing-button disabled:opacity-60" disabled={status === 'sending'}>{send}</button>
    </form>
  )
}
