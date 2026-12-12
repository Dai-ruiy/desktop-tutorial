// Only the receiving browser holds the temporary private key. No broker or relay.
export const lifetime = 180_000
const ec = {name:'ECDH', namedCurve:'P-256'}
const text = new TextEncoder()
const enc = (a:ArrayBuffer)=>btoa(String.fromCharCode(...new Uint8Array(a)))
  .replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
function dec(s:string,size:number) {
  if(!/^[a-zA-Z0-9_-]+$/.test(s) || s.length!==Math.ceil(size*4/3))throw Error('format')
  const raw=Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
  if(raw.byteLength!==size || enc(raw.buffer)!==s)throw Error('format')
  return raw
}
export function validUntil(expires:number,now=Date.now()){
  if(!Number.isSafeInteger(expires)||expires<=now||expires>now+lifetime+10_000)throw Error('expired')
}
async function createKeys(){
  const pair=await crypto.subtle.generateKey(ec,false,['deriveBits'])
  const pub=enc(await crypto.subtle.exportKey('raw',pair.publicKey))
  return {privateKey:pair.privateKey,pub}
}
async function readPublic(value:string){
  const bytes=dec(value,65)
  if(bytes[0]!==4)throw Error('format')
  return crypto.subtle.importKey('raw',bytes,ec,false,[])
}
export async function inspectRequest(code:string){
  if(code.length>130)throw Error('format')
  const [tag,str,pub,...extra]=code.split('.')
  if(tag!=='jyreq1'||extra.length||!/^\d{13}$/.test(str)||!pub)throw Error('format')
  const expires=Number(str)
  validUntil(expires)
  await readPublic(pub)
  const digest=await crypto.subtle.digest('SHA-256',text.encode(code))
  const id=enc(digest.slice(0,16))
  const pin=(new DataView(digest).getUint32(16)%1_000_000).toString().padStart(6,'0')
  return {code,id,expires,pub,pin}
}
export type RequestCode=Awaited<ReturnType<typeof inspectRequest>>
export type Pending=RequestCode & {privateKey:CryptoKey; epoch:string}
export async function newRequest(epoch:string):Promise<Pending>{
  const {pub,privateKey}=await createKeys()
  const code='jyreq1.'+(Date.now()+lifetime)+'.'+pub
  return {...await inspectRequest(code),privateKey,epoch}
}
async function wrappingKey(privateKey:CryptoKey,peer:string,id:string,header:string){
  const shared=await crypto.subtle.deriveBits({name:'ECDH',public:await readPublic(peer)},privateKey,256)
  const material=await crypto.subtle.importKey('raw',shared,'HKDF',false,['deriveKey'])
  new Uint8Array(shared).fill(0)
  return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:dec(id,16),info:text.encode(header)},
    material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function grant(req:RequestCode,token:string){
  const {id,expires,pub}=await inspectRequest(req.code)
  if(id!==req.id||req.expires!==expires||pub!==req.pub)throw Error('mismatch')
  const sender=await createKeys()
  const nonce=crypto.getRandomValues(new Uint8Array(12))
  const header=['jyok1',id,expires,sender.pub,enc(nonce.buffer)].join('.')
  const key=await wrappingKey(sender.privateKey,pub,id,header)
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv:nonce,additionalData:text.encode(header)},key,dec(token,32))
  validUntil(expires)
  return header+'.'+enc(cipher)
}
export async function unwrap(p:Pending,grantCode:string){
  validUntil(p.expires)
  if(grantCode.length>240)throw Error('format')
  const [tag,id,str,pub,iv,cipher,...extra]=grantCode.split('.')
  if(tag!=='jyok1'||extra.length||id!==p.id||str!==String(p.expires)||!iv||!pub||!cipher)throw Error('mismatch')
  const header=grantCode.slice(0,grantCode.lastIndexOf('.'))
  const key=await wrappingKey(p.privateKey,pub,id,header)
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:dec(iv,12),additionalData:text.encode(header)},key,dec(cipher,48))
  validUntil(p.expires)
  return enc(data)
}
