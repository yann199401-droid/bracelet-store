'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { rememberSearchVisit } from '@/lib/search-visit'
import {
  analyticsAvailable, consentChoice, consentKey, setAnalyticsPermission,
  storefrontPathname, trackPage, trackWhenReady, trackContact,
} from '@/lib/web-analytics'

const copy={
  en:['Allow Google Analytics cookies to measure visits and quote requests? You can change your choice at any time.','Allow','Decline','Analytics preferences'],
  ja:['アクセス数やお見積もり依頼の件数を集計するため、Google アナリティクスの Cookie を使用してもよろしいですか？設定はいつでも変更できます。','許可する','許可しない','アクセス解析の設定'],
  ko:['방문 및 견적 요청 통계를 위해 Google 애널리틱스 쿠키 사용에 동의하시나요? 언제든지 설정을 변경할 수 있습니다.','동의','거부','분석 쿠키 설정'],
  th:['อนุญาตให้ใช้คุกกี้ Google Analytics เพื่อวัดจำนวนการเข้าชมและการขอใบเสนอราคาไหม คุณเปลี่ยนการตั้งค่าได้ทุกเมื่อ','อนุญาต','ไม่อนุญาต','ตั้งค่าคุกกี้วิเคราะห์'],
  'zh-hant':['是否允許使用 Google Analytics Cookie 統計瀏覽與詢價次數？您隨時可以變更選擇。','允許','拒絕','分析 Cookie 設定'],
  de:['Dürfen wir mit Google Analytics Cookies für die Auswertung von Besuchen und Angebotsanfragen setzen? Sie können Ihre Auswahl jederzeit ändern.','Zustimmen','Ablehnen','Analyse-Einstellungen'],
  fr:['Acceptez-vous les cookies Google Analytics pour mesurer les visites et les demandes de devis ? Vous pouvez changer d’avis à tout moment.','Accepter','Refuser','Préférences de mesure d’audience'],
}

function Preferences(){
  const path=usePathname()
  const query=useSearchParams()
  const [open,setOpen]=useState(false)
  const [available,setAvailable]=useState(false)
  const first=useRef(true)
  const [question,accept,decline,settings]=copy[path?.split('/')[1]]||copy.en
  useEffect(()=>{
    if(!storefrontPathname(path)){
      setAvailable(false)
      setAnalyticsPermission(false)
      return
    }
    // Only an actual page load has a fresh document.referrer.
    rememberSearchVisit(first.current?document.referrer:'')
    first.current=false
    if(!analyticsAvailable())return
    setAvailable(true)
    let cancel
    const sync=()=>{
      cancel?.()
      const choice=consentChoice()
      setOpen(!choice)
      setAnalyticsPermission(choice==='yes')
      cancel=trackWhenReady()
    }
    sync()
    const storage=e=>{if(e.key===consentKey||e.key===null)sync()}
    window.addEventListener('storage',storage)
    document.addEventListener('click',trackContact,true)
    return ()=>{
      cancel?.()
      window.removeEventListener('storage',storage)
      document.removeEventListener('click',trackContact,true)
    }
  },[path,query])
  if(!available||!storefrontPathname(path))return null
  function choose(value){
    setAnalyticsPermission(value,true)
    setOpen(false)
    if(value)trackPage()
  }
  return <>
    <div className="bg-[#f7f5ef] px-6 py-3 text-center text-sm text-stone-700">
      <button type="button" aria-expanded={open} className="min-h-11 underline underline-offset-4" onClick={()=>setOpen(true)}>{settings}</button>
    </div>
    {open&&<aside aria-label={settings} className="fixed bottom-3 left-3 right-3 z-[80] max-w-md rounded-xl border border-stone-300 bg-[#fcfbf6] p-4 text-sm leading-6 text-stone-800 shadow-lg sm:bottom-5 sm:left-5">
      <p>{question}</p>
      <div className="mt-3 flex gap-3">
        {[[decline,false],[accept,true]].map(([label,value])=>
          <button type="button" key={label} onClick={()=>choose(value)}
            className="min-h-11 flex-1 rounded-md border border-[#45594a] px-2 py-1 font-medium text-[#304134] hover:bg-stone-100">{label}</button>)}
      </div>
    </aside>}
  </>
}

export default function SearchVisit(){
  return <Suspense fallback={null}><Preferences/></Suspense>
}
