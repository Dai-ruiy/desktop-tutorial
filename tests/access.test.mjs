import {test} from 'node:test'
import assert from 'node:assert/strict'
import {randomBytes,pbkdf2Sync,createCipheriv} from 'node:crypto'
import {unwrapPassword,sealDevice,unseal,reportToken} from '../src/access-crypto.ts'

const password=randomBytes(24).toString('hex'), key=randomBytes(32)
function envelope(){
  const salt=randomBytes(24),iv=randomBytes(12),iterations=1200000
  const aes=createCipheriv('aes-256-gcm',pbkdf2Sync(password,salt,iterations,32,'sha256'),iv)
  aes.setAAD(Buffer.from('investment-observation/private-space/v1'))
  const wrapped=Buffer.concat([aes.update(key),aes.final(),aes.getAuthTag()]).toString('base64')
  return {v:1,iterations,salt:salt.toString('base64'),iv:iv.toString('base64'),wrapped}
}
test('owner password opens envelope, wrong password or damaged data fails closed',async()=>{
  const env=envelope()
  assert.equal(reportToken(await unwrapPassword(password,env)),key.toString('base64url'))
  await assert.rejects(unwrapPassword(password+'a',env),/password/)
  await assert.rejects(unwrapPassword(password,{...env,iv:randomBytes(12).toString('base64')}),/password/)
  await assert.rejects(unwrapPassword(password,{...env,iterations:1}),/format/)
})
test('a remembered ticket requires this browser and current lock generation',async()=>{
  const create=()=>crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  const local=await create(),ticket=await sealDevice(key,local,'session-1')
  await assert.rejects(crypto.subtle.exportKey('raw',local))
  assert.equal(reportToken(await unseal(ticket,local,'session-1')),key.toString('base64url'))
  await assert.rejects(unseal(ticket,await create(),'session-1'))
  await assert.rejects(unseal(ticket,local,'session-2'))
})
