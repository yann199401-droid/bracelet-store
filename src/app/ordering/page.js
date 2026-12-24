import Link from 'next/link'
export const metadata={title:'How to order samples and wholesale incense accessories',description:'What to check before ordering incense holders, from stick fit and sample availability to freight, payment and delivery.',alternates:{canonical:'/ordering'}}
export default function Ordering(){
  return <div className="timing-page"><article className="timing-shell max-w-3xl py-12">
    <Link href="/wholesale" className="timing-link">Wholesale</Link>
    <h1 className="my-6 text-4xl">Ordering from MyZenBeads</h1>
    <p className="leading-7">We help shops and studios compare incense accessories by stick fit, ash coverage and available space. Listed dimensions come from supplier materials. Ask us to verify any measurement critical to your order.</p>
    {[
      ['1. Choose your styles','Share the quantities you have in mind, your delivery country and any size or packaging requirements. The 200-piece lantern minimum applies only to lanterns. We confirm incense accessory minimums by style.'],
      ['2. Ask about samples','Tell us which styles you want to compare. Ask for the sample cost and shipping charge separately. If branding matters, send your requirements so we can check feasibility before quoting.'],
      ['3. Review the written quote','Check the unit price, currency, items included, minimums, packaging and dispatch estimate. Ask us to confirm shipping, any applicable free shipping offer and who covers import charges for your destination.'],
      ['4. Confirm before payment','Agree on the final total, payment method, delivery arrangements and how damage or returns will be handled before paying. Keep the written confirmation. For a delivery issue, send your reference and photos of the packaging and item.'],
    ].map(([h,t])=><section className="my-7 border-t border-stone-300 pt-5" key={h}><h2 className="text-2xl">{h}</h2><p className="mt-3 leading-7">{t}</p></section>)}
    <Link href="/samples" className="timing-button">Ask about incense samples</Link>
    <Link href="/en/about#contact" className="timing-link mt-5 block">Contact us about an order</Link>
  </article></div>
}
