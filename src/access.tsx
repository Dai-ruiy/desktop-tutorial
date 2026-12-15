import React from 'react'
import {createRoot} from 'react-dom/client'
import {Eye, EyeOff} from 'lucide-react'
import {decrypt, root, token} from './desk-data'
import {unlock} from './private-space'

export const requestUnlock = () => window.dispatchEvent(new Event('unlock-request'))

export function PasswordForm(){
  const [visible,toggle]=React.useState(false)
  const [pending,busy]=React.useState(false)
  const [message,fail]=React.useState('')
  const field=React.useRef<HTMLInputElement>(null)
  const keep=React.useRef<HTMLInputElement>(null)
  const current=React.useRef<AbortController|null>(null)
  React.useEffect(()=>()=>current.current?.abort(),[])
  async function submit(e:React.FormEvent){
    e.preventDefault()
    const input=field.current!
    if(pending||!input.value)return
    const controller=current.current=new AbortController()
    busy(true);fail('')
    try{await unlock(root,input.value,!!keep.current?.checked,controller.signal)}
    catch(err){
      if(controller.signal.aborted)return
      const why=err instanceof Error?err.message:''
      fail(why==='password'?'密码不正确，请重新输入。':why==='storage'?'无法保存授权，请允许浏览器使用网站存储。':'无法核实密码，请检查网络后重试。')
      busy(false)
      requestAnimationFrame(()=>{input.focus();input.select()})
    }
  }
  return <form className="space-form" onSubmit={submit}>
    <label htmlFor="space-password">访问密码</label>
    <div className="space-field">
      <input autoFocus ref={field} autoComplete="current-password" type={visible?'text':'password'} id="space-password"
        placeholder="输入访问密码" required readOnly={pending} aria-invalid={!!message} aria-describedby="space-error" onChange={()=>fail('')}/>
      <button className="os-icon" type="button" aria-label={visible?'隐藏密码':'显示密码'} onClick={()=>toggle(!visible)}>
        {visible?<EyeOff/>:<Eye/>}
      </button>
    </div>
    <span id="space-error" role="alert">{message}</span>
    <label className="space-remember"><input ref={keep} type="checkbox" defaultChecked disabled={pending}/>记住此设备</label>
    <p>取消勾选，仅在当前标签页有效。</p>
    <button className="os-apply" type="submit" disabled={pending}>{pending?'正在解锁…':'解锁'}</button>
  </form>
}

export async function access(mount:HTMLElement,us:boolean,ready:(payload:any)=>void){
  const t=token()
  if(!t)return
  try{
    const blob=us?await fetch(root+'us/portfolio.enc',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.text()}):document.querySelector('#mobile-ciphertext')?.textContent
    const data=await decrypt(blob?.trim()||'',t)
    if(t===token()){mount.replaceChildren();ready(data)}
  }catch{
    if(t===token())createRoot(mount).render(<section role="alert">报告读取失败，请检查网络后重试。<button className="ds-primary" onClick={()=>location.reload()}>重新读取</button></section>)
  }
}
