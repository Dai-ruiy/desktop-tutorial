// A password protects a random report key. Changing daily ciphertext never changes the password.
const context = 'investment-observation/private-space/v1'
const bytes = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0))
const encode = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b)))
const utf8 = (s: string) => new TextEncoder().encode(s)
export type Packet = {iv: string; wrapped: string}
type Envelope = Packet & {v: number; iterations: number; salt: string}
export async function unwrapPassword(input: string, envelope: Envelope) {
  if (envelope.v !== 1 || envelope.iterations !== 1200000 || bytes(envelope.salt).length !== 24 ||
      bytes(envelope.iv).length !== 12 || bytes(envelope.wrapped).length !== 48) throw Error('format')
  const base = await crypto.subtle.importKey('raw', utf8(input.normalize('NFC')), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey({
    name: 'PBKDF2', iterations: envelope.iterations, hash: 'SHA-256', salt: bytes(envelope.salt)
  }, base, {name: 'AES-GCM', length: 256}, false, ['decrypt'])
  try { return await unseal(envelope, key, context) }
  catch { throw Error('password') }
}
export async function sealDevice(raw: ArrayBuffer, key: CryptoKey, scope: string): Promise<Packet> {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: utf8(scope)}, key, raw)
  return {iv: encode(iv.buffer), wrapped: encode(encrypted)}
}
export async function unseal(packet: Packet, key: CryptoKey, scope: string) {
  return crypto.subtle.decrypt({name: 'AES-GCM', iv: bytes(packet.iv), additionalData: utf8(scope)},
    key, bytes(packet.wrapped))
}
export const reportToken = (b: ArrayBuffer) => {
  if (b.byteLength !== 32) throw Error('length')
  return encode(b).replaceAll('+','-').replaceAll('/','_').replace(/=+$/, '')
}
