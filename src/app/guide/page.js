import Link from 'next/link'
import { getLocale } from '@/lib/i18n-server'

export function generateMetadata() {
  const en = getLocale() === 'en'
  return { title: en ? 'How to Measure Beads and Size a Bracelet' : '手围与保养指南', description: 'Measure round beads in millimetres with a ruler or calipers. See a 10 mm example, then measure your wrist in centimetres for a comfortable bracelet fit.', alternates: { canonical: '/guide' } }
}

export default function GuidePage() {
  const en = getLocale() === 'en'

  return (
    <div className="timing-page">
      <div className="timing-shell max-w-3xl space-y-5 py-12">
        <h1 className="timing-heading">{en ? 'How to measure beads and size a bracelet' : '手围与保养指南'}</h1>
        {en && <section id="bead-diameter" className="timing-card scroll-mt-24 p-6">
          <h2 className="text-2xl">How to measure round beads in millimetres</h2>
          <p className="mt-3 leading-7">Measure across the widest part of a bead, through its centre. The hole diameter is a separate measurement used to choose a cord.</p>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7">
            <li><strong>With calipers.</strong> Set the display to millimetres and zero the jaws. Close the outer jaws gently against opposite sides of the bead, away from the hole. Check a few beads for variation.</li>
            <li><strong>With a ruler.</strong> Line up five matching round beads so they touch. Align the first outer edge with zero. Read the far edge of the last bead and divide by five. Leave out spacers and knots.</li>
          </ol>
          <figure className="my-5 rounded-lg bg-stone-50 p-4">
            <svg viewBox="0 0 300 92" className="mx-auto w-full max-w-md" role="img" aria-label="Five equal round beads span 50 millimetres from edge to edge">
              {[0,1,2,3,4].map(i=><g key={i}><circle cx={50+i*50} cy="28" r="25" fill="#624839"/><circle cx={50+i*50} cy="28" r="4" fill="#f7f5ef"/></g>)}
              <path d="M25 60H275" stroke="currentColor"/>
              {[0,1,2,3,4,5].map(i=><g key={i}><path d={`M${25+i*50} 56v10`} stroke="currentColor"/><text x={25+i*50} y="81" textAnchor="middle" fontSize="11">{i*10}</text></g>)}
            </svg>
            <figcaption className="text-center text-sm">50 mm ÷ 5 beads = 10 mm per bead. Illustration only, not to scale.</figcaption>
          </figure>
          <p className="leading-7">On a finished bracelet, measure one bead if the strand curves or has knots. For oval beads, record both length and width.</p>
          <Link className="timing-link mt-4 block" href="/blog/field-notes/beads">Why 19 beads of 10 mm each fit differently from a 19 cm wrist</Link>
          <Link className="timing-link mt-3 block" href="/archive?code=red-sandalwood-bracelet-10mm">See the 10 mm sandalwood bracelet</Link>
        </section>}
        <section id="size" className="timing-card scroll-mt-24 p-6">
          <h2 className="text-2xl">{en ? 'Measure your wrist' : '怎么量手围'}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-stone-700">
            <li>{en ? 'Wrap a soft tape around the wrist where you wear a bracelet. Keep the tape snug.' : '用软尺绕手腕平时戴手串的位置一圈，贴合皮肤。'}</li>
            <li>{en ? 'Record your wrist circumference in centimetres.' : '记下厘米数，填写实际手围。'}</li>
            <li>{en ? 'The new collection shows 14–20 cm as standard choices and lets you enter another size. Check the listed fit on products that are available to order.' : '新品系列的常规选项为 14–20 cm，也可以填写其他手围。可下单的现有款以商品页规格为准。'}</li>
          </ol>
        </section>
        <section id="care" className="timing-card scroll-mt-24 p-6">
          <h2 className="text-2xl">{en ? 'Daily care' : '日常保养'}</h2>
          <p className="mt-3 leading-relaxed text-stone-700">{en
            ? 'Wipe with a soft dry cloth after wear. Keep the bracelet away from prolonged moisture, perfume and harsh cleaners. Check the cord for wear before putting it on.'
            : '佩戴后用干燥软布轻拭，尽量避免长时间接触水、香水或强清洁剂。戴之前可以检查一下绳线和连接处是否磨损。'}</p>
        </section>
        <section id="support" className="timing-card scroll-mt-24 p-6">
          <h2 className="text-2xl">{en ? 'Order support' : '购买与售后咨询'}</h2>
          <p className="mt-3 text-stone-700">{en
            ? 'Ask us about fit, packaging, shipping or a recent order. Include your style code or order number when available.'
            : '有尺寸、包装、配送或售后问题，可以联系我们。已有款式编号或订单号时，可以一并提供。'}</p>
          <Link href="/en/about#contact" className="timing-link mt-4 inline-block">{en ? 'Contact us' : '联系客服'}</Link>
        </section>
      </div>
    </div>
  )
}
