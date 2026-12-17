'use client'

import { useState } from 'react'
import { LONG_LANTERN_SIZES } from '@/lib/lantern-specs'

const fields = [
  ['Available width (cm)', '160'],
  ['Gap between lanterns (cm)', '10'],
  ['Margin at each end (cm)', '15'],
]

export default function SizePlanner({ lantern }) {
  const inputs = lantern ? fields : [['Horizontal reach from centre (cm)', '7.5']]
  const [values, setValues] = useState(() => inputs.map(([, initial]) => initial))
  const valid = values.every((s, i) => s !== '' && Number.isFinite(+s) &&
    +s >= 0 && +s <= 100000 && (i || !lantern || +s > 0) && Number.isInteger(+s * 10))
  const [width, gap, margin] = values.map(v => Math.round(Number(v) * 10))
  const sizes = lantern ? LONG_LANTERN_SIZES.map(s => s.diameter) : [12, 14, 17]
  return <section id="planner" className="timing-card my-8 scroll-mt-24 p-5 sm:p-7">
    <h2 className="text-2xl">{lantern ? 'Lantern spacing calculator' : 'Incense tray size calculator'}</h2>
    <p className="my-4 leading-7">{lantern
      ? 'Measure a clear span between obstructions. Reserve the same margin at both ends. Each row below assumes one diameter throughout.'
      : 'Fit an unlit stick into a centred holder. Measure along the table from the centre to the point directly below the tip. Use this horizontal distance, even if the stick itself is much longer.'}</p>
    <div className="grid gap-4 sm:grid-cols-3">
      {inputs.map(([label], i) => <label key={label} className="flex flex-col justify-between gap-2 text-sm">
        {label}
        <input className="w-full rounded border border-stone-400 bg-white p-3 text-base text-stone-900"
          type="number" inputMode="decimal" min={lantern && !i ? 0.1 : 0} max="100000" step="0.1"
          value={values[i]} onChange={e => setValues(values.map((v,j) => i === j ? e.target.value : v))}/>
      </label>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      {!valid ? <p className="mt-4">Enter measurements from 0 to 100,000 cm with at most one decimal place. Available width must be positive.</p> :
        <table className="my-5 w-full text-left tabular-nums">
          <thead><tr><th className="py-2">Diameter</th><th>{lantern ? 'Maximum per row' : 'Tip position'}</th></tr></thead>
          <tbody>{sizes.map(d => {
            const clearance = d * 5 - width
            return <tr key={d} className="border-t border-stone-300">
              <th scope="row" className="py-2 font-normal">{d} cm</th>
              <td>{lantern ? Math.max(0, Math.floor((width - 2 * margin + gap) / (10 * d + gap)))
                : clearance === 0 ? 'At the rim' : Math.abs(clearance) / 10 + ' cm ' + (clearance > 0 ? 'inside' : 'beyond') + ' the rim'}</td>
            </tr>
          })}</tbody>
        </table>}
    </div>
    <p className="mt-4 text-sm leading-6">{lantern
      ? 'For example, four 25 cm lanterns need 100 cm for the bodies, 30 cm for three gaps and 30 cm for the ends. This layout estimate excludes fittings and movement. Confirm installation clearances separately.'
      : 'A 17 cm tray has an 8.5 cm radius. At 7.5 cm reach, the tip sits 1 cm inside the rim. This checks geometry only. Ash can drift, and a raised rim can reduce usable space.'}</p>
  </section>
}
