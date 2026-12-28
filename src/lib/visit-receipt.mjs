import {randomUUID,createHmac} from 'node:crypto'
import jwt from 'jsonwebtoken'
import {channels} from './channels.mjs'

const audience='myzenbeads:visit'
function signingKey(){
  return createHmac('sha256',process.env.JWT_SECRET).update(audience).digest()
}
export function issueVisit(channel,now){
  if(!process.env.JWT_SECRET||!channels.includes(channel))return null
  return jwt.sign({channel,iat:Math.floor(now.getTime()/1000)},signingKey(),
    {algorithm:'HS256',audience,jwtid:randomUUID(),expiresIn:1800})
}
export function verifiedVisit(receipt,channel){
  if(typeof receipt!=='string'||receipt.length>650||!channels.includes(channel))return null
  try{
    const v=jwt.verify(receipt,signingKey(),{audience,algorithms:['HS256']})
    if(v.channel===channel)return new Date(v.iat*1000).toISOString().slice(0,10)+':'+channel+':'+v.jti
  }catch{ /* A missing or expired receipt must never block an inquiry. */ }
  return null
}
