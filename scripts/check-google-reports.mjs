import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {issueVisit, verifiedVisit} from '../src/lib/visit-receipt.mjs'
import {reportRequests,formatReports,formatRealtime} from '../src/lib/ga-report.mjs'
import {propertyNumber} from '../src/lib/analytics-config.mjs'

process.env.JWT_SECRET=randomBytes(32).toString('hex')
const now=new Date()
const receipt=issueVisit('email',now)
assert(verifiedVisit(receipt,'email').startsWith(now.toISOString().slice(0,10)+':email:'))
assert.equal(verifiedVisit(receipt,'direct'),null)
assert.equal(verifiedVisit(true,'email'),null)
assert.equal(verifiedVisit(issueVisit('email',new Date(Date.now()-1900000)),'email'),null)
const property='properties/'+propertyNumber
for(const d of [7,28,90]){
 const reports=reportRequests(d,property)
 assert.equal(reports.length,5)
 assert(reports.every(r=>r.property===property&&r.dateRanges[0].startDate===(d-1)+'daysAgo'))
 assert.equal(reports[0].dimensions.length,0)
}
const row=(dims,values)=>({dimensionValues:dims.map(value=>({value})),metricValues:values.map(v=>({value:String(v)}))})
const ga=formatReports([
 {rows:[row([],[3,20,5,0.44,33.67,1])]},
 {rows:[row(['20261227'],[2,3,12]),row(['20261228'],[2,2,8])]},
 {rows:[row(['google / organic','(organic)'],[5,3,4,20])]},
 {rows:[row(['/en'],[20,3])]},
 {rows:[row(['contact_click','google / organic'],[3]),row(['generate_lead','google / organic'],[1])]}
])
assert.equal(ga.overview.totals.activeUsers,3)
assert.equal(ga.overview.totals.bounceRate,44)
assert.equal(ga.overview.totals.avgDuration,34)
assert.equal(ga.overview.dateSeries[0].date,'2026-12-27')
assert.deepEqual(ga.events,[{source:'google / organic',leads:1,clicks:3}])
assert.equal(formatReports([{}, {}, {}, {}, {}]).overview.totals.sessions,0)
assert.equal(formatReports([{}, {}, {}, {}, {}]).hasRows,false)
assert.equal(ga.hasRows,true)
const metricHeaders=[{name:'screenPageViews'},{name:'activeUsers'}]
const live=formatRealtime({metricHeaders,rows:[row([],[5,2])]})
assert.equal(live.users,2)
assert.equal(live.views,5)
assert.equal(formatRealtime({metricHeaders}).users,0)
assert.equal(formatRealtime({metricHeaders,rows:[row([],[1])]}),null)
assert.equal(formatRealtime(null),null)
assert.throws(()=>formatReports([{}]))
console.log('Passed anonymous receipts, channel binding, expiry, period totals, bounce rate, events and empty reports')

assert(verifiedVisit(issueVisit('outreach',new Date(),'de-incense'),'outreach').endsWith(':de-incense'))
assert(verifiedVisit(issueVisit('outreach',new Date(),'private-data'),'outreach').endsWith(':other'))
