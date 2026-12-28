'use client'

import { useState } from 'react'
import { trackSavedLead } from '@/lib/web-analytics'
import { searchChannel, visitReceipt } from '@/lib/search-visit'

export default function RegionalInquiry({ language, item, minimum }) {
  const th = language === 'th'
  const ja = language === 'ja'
  const [state, setState] = useState('idle')
  const [reference, setReference] = useState(null)
  async function submit(event) {
    event.preventDefault()
    if (state === 'sending') return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    setState('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, locale: language, kind: 'regional', item, channel: searchChannel(), visitReceipt: visitReceipt() }) })
      if (!res.ok) throw new Error()
      const result=await res.json()
      trackSavedLead(result,'regional')
      setReference(result.reference)
      setState('sent')
    } catch { setState('failed') }
  }
  if (state === 'sent') return <p role="status">{th ? 'ได้รับคำขอแล้ว เลขที่' : ja ? 'お問い合わせを受け付けました。受付番号' : '문의가 접수되었습니다. 접수 번호'} #{reference}</p>
  const input = 'mt-1 block w-full rounded border border-stone-300 bg-white p-3'
  return <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
    <label>{th ? 'ชื่อ' : ja ? 'お名前' : '이름'}<input name="name" autoComplete="name" required maxLength={100} className={input}/></label>
    <label>{th ? 'อีเมล' : ja ? 'メールアドレス' : '이메일 주소'}<input name="email" type="email" autoComplete="email" required maxLength={254} className={input}/></label>
    {item && <>
      <label>{th ? 'จำนวน' : ja ? 'ご希望の数量' : '희망 수량'}<input name="quantity" type="number" required min={minimum} defaultValue={minimum} max={100000} className={input}/></label>
      <label>{th ? 'ประเทศหรือพื้นที่จัดส่ง' : ja ? 'お届け先の国・地域' : '배송 국가 또는 지역'}<input name="country" autoComplete="country-name" required maxLength={100} className={input}/></label>
      {language === 'ko' && item === 'full-moon-bowl' && <>
        <label>원하는 지름 (선택)<input name="diameter" maxLength={60} className={input} placeholder="예: 바깥지름 16~18cm"/></label>
        <label>배송지 우편번호 (선택)<input name="postalCode" autoComplete="postal-code" maxLength={20} className={input}/></label>
        <label className="sm:col-span-2"><input type="checkbox" name="recording" value="yes"/> 구매 전에 실제 제품의 소리를 들어 보고 싶어요.</label>
      </>}
    </>}
    <label className="sm:col-span-2">{item ? (th ? 'ขนาดหรือรายละเอียดเพิ่มเติม (ไม่บังคับ)' : ja ? 'サイズなどのご要望（任意）' : '크기 등 요청 사항 (선택)') : (th ? 'ข้อความ' : ja ? 'お問い合わせ内容' : '문의 내용')}
      <textarea name="message" required={!item} maxLength={2000} rows={4} className={input}/>
    </label>
    {state === 'failed' && <p role="alert">{th ? 'ส่งคำขอไม่สำเร็จ โปรดลองอีกครั้ง' : ja ? '送信できませんでした。もう一度お試しください。' : '전송하지 못했습니다. 다시 시도해 주세요.'}</p>}
    <button disabled={state === 'sending'} className="timing-button">{th ? 'ส่งคำขอ' : ja ? '問い合わせを送信する' : '문의 보내기'}</button>
  </form>
}
