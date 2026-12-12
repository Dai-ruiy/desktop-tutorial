import {test} from 'node:test'
import assert from 'node:assert/strict'
import {newRequest,inspectRequest,validUntil,grant,unwrap,lifetime} from '../src/pair-code.ts'
const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url')

test('pairing code binds one non-exportable browser key, without raw access data',async()=>{
  const phone=await newRequest('test')
  assert.equal(phone.privateKey.extractable,false)
  await assert.rejects(()=>crypto.subtle.exportKey('jwk',phone.privateKey))
  const request=await inspectRequest(phone.code)
  assert.match(request.pin,/^\d{6}$/)
  assert.equal(request.pin,phone.pin)
  assert.equal(request.privateKey,undefined)
  const ticket=await grant(request,token)
  assert(!phone.code.includes(token)&&!ticket.includes(token))
  assert.equal(await unwrap(phone,ticket),token)
  const other=await newRequest('test')
  await assert.rejects(()=>unwrap(other,ticket))
  await assert.rejects(()=>unwrap({...phone,privateKey:other.privateKey},ticket))
  assert.notEqual(ticket,await grant(request,token))
})

test('reject edited ciphertext, context, malformed and legacy links',async()=>{
  const phone=await newRequest('test')
  const ticket=await grant(phone,token)
  const pos=ticket.lastIndexOf('.')+1
  await assert.rejects(()=>unwrap(phone,ticket.slice(0,pos)+(ticket[pos]==='A'?'B':'A')+ticket.slice(pos+1)))
  await assert.rejects(()=>unwrap(phone,ticket.replace(phone.id,'other')))
  await assert.rejects(()=>unwrap(phone,ticket+'.extra'))
  await assert.rejects(()=>unwrap(phone,token))
  await assert.rejects(()=>inspectRequest(token))
  await assert.rejects(()=>inspectRequest(phone.code+'.extra'))
  await assert.rejects(()=>inspectRequest(phone.code.slice(0,24)+'0'.repeat(90)))
  const other=await newRequest('test')
  await assert.rejects(()=>grant({...phone,code:other.code},token))
})
test('expires at the exact boundary and rejects clock drift',async()=>{
  const now=Date.now()
  validUntil(now+lifetime,now)
  assert.throws(()=>validUntil(now,now))
  assert.throws(()=>validUntil(now+lifetime+11_000,now))
  const req=await newRequest('test')
  const ticket=await grant(req,token)
  const old=Date.now
  try{
    Date.now=()=>req.expires
    await assert.rejects(()=>inspectRequest(req.code))
    await assert.rejects(()=>grant(req,token))
    await assert.rejects(()=>unwrap(req,ticket))
  }finally{Date.now=old}
})
