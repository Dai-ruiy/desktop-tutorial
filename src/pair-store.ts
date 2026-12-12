import {type Pending,newRequest,validUntil} from './pair-code'

// One pending request for this browser, shared with the tab opened by a system camera.
// A read-write transaction checks and deletes it atomically, including concurrent scans.
const slot='active'
function database():Promise<IDBDatabase>{
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('jybd-device-v1',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('pending')
    request.onerror=request.onblocked=()=>reject(Error('storage'))
    request.onsuccess=()=>resolve(request.result)
  })
}
async function update<T>(edit:(current:Pending|undefined,store:IDBObjectStore)=>T){
  const db=await database()
  try{
    return await new Promise<T>((resolve,reject)=>{
      const tx=db.transaction('pending','readwrite'),store=tx.objectStore('pending')
      const get=store.get(slot)
      let result:T
      get.onsuccess=()=>{
        try {result=edit(get.result,store)}
        catch(error){tx.abort();reject(error)}
      }
      tx.oncomplete=()=>resolve(result)
      tx.onabort=tx.onerror=()=>reject(Error('storage'))
    })
  }finally{db.close()}
}
const epoch=()=>localStorage.getItem('desk.lock')||''
export async function begin(){
  const p=await newRequest(epoch())
  await update((_,store)=>{store.put(p,slot)})
  return p
}
export const pending=()=>update((p,store)=>{
  if(!p)return
  if(p.epoch!==epoch()||p.expires<=Date.now()){store.delete(slot);return}
  return p
})
export const revoke=(id:string)=>update((p,store)=>{if(p?.id===id)store.delete(slot)})
export const consume=(id:string)=>update((p,store)=>{
  if(!p||p.id!==id||p.epoch!==epoch())throw Error('consumed')
  validUntil(p.expires)
  store.delete(slot)
})
export function stillCurrent(p:Pending){
  if(p.epoch!==epoch())throw Error('cancelled')
  validUntil(p.expires)
}
