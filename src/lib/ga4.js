import { IdentityPoolClient } from 'google-auth-library'
import { getVercelOidcToken } from '@vercel/oidc'
import { propertyNumber } from './analytics-config.mjs'
import { reportRequests,formatReports,realtimeRequest,formatRealtime } from './ga-report.mjs'

// Public workload identifiers only. The provider and the service-account binding
// both restrict access to the production subject of this particular project.
const audience='//iam.googleapis.com/projects/187732286209/locations/global/workloadIdentityPools/myzenbeads-production/providers/vercel'
const reader='ga4-reader@myzenbeads-reports.iam.gserviceaccount.com'
const property='properties/'+propertyNumber
const cache=new Map()
let auth
function getClient(){
  return auth??=new IdentityPoolClient({
    type:'external_account',audience,
    subject_token_type:'urn:ietf:params:oauth:token-type:jwt',
    token_url:'https://sts.googleapis.com/v1/token',
    service_account_impersonation_url:'https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/'+reader+':generateAccessToken',
    subject_token_supplier:{getSubjectToken:()=>getVercelOidcToken()},
    scopes:['https://www.googleapis.com/auth/analytics.readonly']
  })
}
async function query(days){
  let stage='identity'
  try{
    const client=getClient()
    await client.getAccessToken()
    stage='report'
    const result=await client.request({
      url:'https://analyticsdata.googleapis.com/v1beta/'+property+':batchRunReports',
      method:'POST',data:{requests:reportRequests(days,property)},timeout:8500,retry:false
    })
    const ga4=formatReports(result.data.reports)
    return {analyticsStatus:'connected',ga4:{...ga4,asOf:new Date().toISOString()}}
  }catch(error){
    // Never serialize OAuth responses, headers or Google client errors.
    const status=error.response?.status
    return {analyticsStatus:stage==='identity'?'identity-error':status===403?'permission-denied':
      status===429?'quota':status===400?'invalid-report':'unavailable',ga4:null}
  }
}
async function standardReport(days){
  const previous=cache.get(days)
  if(previous?.expires>Date.now())return previous.pending
  const entry={expires:Date.now()+180000}
  let timer
  entry.pending=Promise.race([query(days),new Promise(resolve=>{
    timer=setTimeout(()=>resolve({analyticsStatus:'timeout',ga4:null}),12500)
  })]).then(result=>{
    clearTimeout(timer)
    if(!result.ga4)entry.expires=0
    return result
  })
  cache.set(days,entry)
  return entry.pending
}

// One short-lived snapshot for all date ranges. A failed realtime call must
// not block the standard reports or appear as zero visitors.
let snapshot
function realtimeReport(){
  if(snapshot?.expires>Date.now())return snapshot.pending
  const pending=getClient().request({
    url:'https://analyticsdata.googleapis.com/v1beta/'+property+':runRealtimeReport',
    method:'POST',data:realtimeRequest,timeout:3500,retry:false
  }).then(result=>formatRealtime(result.data)).catch(()=>null)
  snapshot={expires:Date.now()+30000,pending}
  return pending
}

export async function getAnalytics(days){
  if((process.env.GA4_PROPERTY_ID||propertyNumber).trim().replace(/^properties\//,'')!==propertyNumber)
    return {analyticsStatus:'missing-property',ga4:null}
  if(process.env.VERCEL_ENV!=='production')return {analyticsStatus:'production-only',ga4:null}
  const result=await standardReport(days)
  if(!result.ga4)return result
  return {...result,realtime:await realtimeReport()}
}
