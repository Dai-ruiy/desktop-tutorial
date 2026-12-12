import React from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft,Check,Clock3,Copy,ShieldCheck,Smartphone} from 'lucide-react'
import {Code,Reader} from './pair-camera'
import {type RequestCode,type Pending,inspectRequest,grant,unwrap,validUntil} from './pair-code'
import {begin,pending,consume,revoke,stillCurrent} from './pair-store'
import {root,token,source,decrypt} from './desk-data'
import {rememberDevice,forget} from './access'

const pairURL=root+'pair/'
const holdings=root+'h/'
const startLink=pairURL+'#start'
const grantLink=pairURL+'#'
const goBack=()=>location.replace(holdings)
const expired='配对已过期或设备时间不一致。请核对两端时间，再用手机生成新码。'

async function validate(t:string){
  if(!/^[A-Za-z0-9_-]{43}$/.test(t))throw Error('key')
  const raw=await (await source('strategies.enc')).text()
  const plan=await decrypt(raw,t)
  if(!plan?.guard||!plan.version||!Array.isArray(plan.positions))throw Error('key')
}
function useSeconds(until?:number){
  const [now,set]=React.useState(Date.now)
  React.useEffect(()=>{
    if(!until)return
    const tick=()=>set(Date.now())
    tick()
    const interval=setInterval(tick,500)
    document.addEventListener('visibilitychange',tick)
    return ()=>{clearInterval(interval);document.removeEventListener('visibilitychange',tick)}
  },[until])
  return Math.min(180,Math.max(0,Math.ceil(((until||0)-now)/1000)))
}
function Time({left}:{left:number}){
  return <span className="pair-time"><Clock3 size={14}/>{Math.floor(left/60)}:{String(left%60).padStart(2,'0')} 后失效</span>
}
function Pin({request}:{request:RequestCode}){
  return <div className="pair-pin"><span>核对数字</span><b>{request.pin.slice(0,3)} {request.pin.slice(3)}</b></div>
}
function Sender(){
  const [request,setRequest]=React.useState<RequestCode>()
  const [qr,setQr]=React.useState(''),[error,fail]=React.useState(''),[busy,setBusy]=React.useState(false)
  const left=useSeconds(request?.expires)
  const input=React.useRef<HTMLInputElement>(null)
  const reset=()=>{setRequest(undefined);setQr('');fail('')}
  const read=async (s:string)=>{
    setBusy(true);fail('')
    try{setRequest(await inspectRequest(s.trim()))}
    catch(e){fail(e instanceof Error&&e.message==='expired'?expired:'没有识别到手机设备码。请扫描手机上的方形码，或粘贴完整设备码。')}
    finally{setBusy(false)}
  }
  async function approve(){
    if(!request||busy)return
    setBusy(true);fail('')
    try{
      const t=token()
      await validate(t)
      const result=await grant(request,t)
      if(token()!==t)throw Error()
      setQr(grantLink+result)
    }catch{fail('授权未完成。请检查设备码是否过期、电脑是否仍能打开持仓。')}
    finally{setBusy(false)}
  }
  React.useEffect(()=>{
    if(request&&Date.now()>=request.expires)setQr('')
  },[request,left])
  if(request&&Date.now()>=request.expires)return <>
    <h1>配对已到期</h1><p>请在手机上生成新设备码，用电脑重新扫描。</p>
    <button className="pair-action" onClick={reset}>重新配对</button></>
  if(!request)return <>
    <div className="pair-kicker">已解锁的设备</div><h1>授权手机</h1>
    <p>首次配对后，就能在手机上直接打开报告。</p>
    <div className="pair-start">
      <Code value={startLink} label="手机配对入口"/>
      <div><h2>1　手机打开配对页</h2><p>用手机相机扫左侧入口码，选择常用浏览器。也可以在手机的持仓解锁页点「扫码配对」。</p></div>
    </div>
    <h2>2　让电脑识别手机设备码</h2>
    <p>把手机屏幕朝向电脑摄像头。两边数字一致再授权。</p>
    <Reader front accept={read} off={busy}/>
    <details className="pair-manual"><summary>电脑没有摄像头？粘贴设备码</summary>
      <p>在手机上点「复制设备码」，用跨设备剪贴板或自己的设备传到这里。</p>
      <form onSubmit={e=>{e.preventDefault();void read(input.current!.value)}}>
        <input ref={input} placeholder="粘贴以 jyreq1. 开头的设备码" aria-label="手机设备码" autoComplete="off" maxLength={150}/>
        <button type="submit" disabled={busy}>核对</button>
      </form>
    </details>
    {error&&<p role="alert">{error}</p>}
  </>
  return qr?<>
    <div className="pair-between"><span className="pair-kicker">最后一步</span><Time left={left}/></div>
    <h1>用手机扫这个授权码</h1>
    <p>在刚才的手机页面点「扫描电脑授权码」，用后置摄像头对准下方二维码。</p>
    <Code value={qr} label="一次性授权码"/>
    <Pin request={request}/>
    <p>仅刚才申请的浏览器可用一次。手机打开报告后，就可以关闭此页。</p>
    <button className="pair-action" onClick={goBack}>完成，返回持仓</button>
    <button className="pair-text" onClick={reset}>重新识别设备码</button>
  </>:<>
    <div className="pair-between"><span className="pair-kicker">确认设备</span><Time left={left}/></div>
    <h1>两边数字一样吗？</h1>
    <Pin request={request}/>
    <p>只授权你手里的私人手机。授权后，这个浏览器能查看完整持仓、研究和复盘，并记住访问密钥。</p>
    <p className="pair-caution">请当面核对手机上的 6 位数字。不要使用别人发来的设备码。</p>
    <button className="pair-action" disabled={busy} onClick={approve}><ShieldCheck size={19}/>{busy?'正在核实…':'数字一致，授权此手机'}</button>
    <button className="pair-text" disabled={busy} onClick={reset}>不一致，取消</button>
    {error&&<p role="alert">{error}</p>}
  </>
}
function Receiver({incoming}:{incoming:string}){
  const [device,setDevice]=React.useState<Pending>()
  const [busy,setBusy]=React.useState(true),[error,fail]=React.useState('')
  const [copy,setCopy]=React.useState(''),[fallback,showCode]=React.useState(false)
  const left=useSeconds(device?.expires)
  const active=React.useRef(true),working=React.useRef(false)
  async function start(fresh=false){
    setBusy(true);fail('');setCopy('');showCode(false)
    try{
      const d=(!fresh&&await pending())||await begin()
      if(active.current)setDevice(d)
    }catch{fail('无法保存临时配对信息。请用系统浏览器的普通窗口打开，并允许网站存储。')}
    finally{if(active.current)setBusy(false)}
  }
  async function receive(value:string,fromLink=false){
    if(working.current)return
    working.current=true
    setBusy(true);fail('')
    let problem='授权码无效或与本机不匹配。请使用刚才生成设备码的浏览器。'
    try{
      if(!value.startsWith(grantLink+'jyok1.'))throw Error()
      const p=await pending()
      if(!p){
        problem='此授权码已使用、已过期，或当前浏览器没有申请。请回到原浏览器扫码。'
        throw Error()
      }
      if(!fromLink&&p.id!==device?.id)throw Error()
      const t=await unwrap(p,value.slice(grantLink.length))
      problem='暂时无法核对报告。请检查网络，回到配对页重试。'
      await validate(t)
      if(!active.current||token())throw Error()
      problem='此配对已失效，请重新申请。'
      await consume(p.id)
      if(!active.current||token())throw Error()
      stillCurrent(p)
      problem='浏览器未能保存密钥。请允许网站存储后重新配对。'
      rememberDevice(t)
      goBack()
    }catch(e){
      if(active.current){
        fail(e instanceof Error&&e.message==='expired'?expired:problem)
        setBusy(false)
      }
    }finally{working.current=false}
  }
  React.useEffect(()=>{
    if(incoming)void receive(grantLink+incoming,true)
    else void start()
    return ()=>{active.current=false}
  },[])
  React.useEffect(()=>{
    if(!device||Date.now()<device.expires)return
    void revoke(device.id).catch(()=>{})
  },[device,left])
  const cancel=async()=>{
    active.current=false
    try{if(device)await revoke(device.id);goBack()}
    catch{active.current=true;fail('取消失败，请等设备码到期后重试。')}
  }
  if(!device)return <>
    <h1>{busy?(incoming?'正在核对授权码…':'正在生成设备码…'):'暂未配对'}</h1>
    {error&&<p role="alert">{error}</p>}
    {!busy&&<button className="pair-action" onClick={()=>void start(true)}>生成新设备码</button>}
    <a className="pair-text" href={holdings}>返回持仓</a>
  </>
  if(Date.now()>=device.expires)return <>
    <h1>设备码已到期</h1><p>旧授权码无法继续使用。重新生成后请用电脑扫描新码。</p>
    <button className="pair-action" disabled={busy} onClick={()=>void start(true)}>生成新设备码</button>
    <a className="pair-text" href={holdings}>返回持仓</a>
  </>
  return <>
    <div className="pair-between"><span className="pair-kicker">新设备</span><Time left={left}/></div>
    <h1>让电脑扫这个设备码</h1>
    <p>在已解锁的电脑上点「授权手机」，用电脑摄像头扫下方设备码。</p>
    <Code value={device.code} label="手机设备码"/>
    <Pin request={device}/>
    <button className="pair-text" onClick={async()=>{
      try{await navigator.clipboard.writeText(device.code);setCopy('设备码已复制')}
      catch{showCode(true)}
    }}><Copy size={15}/>{copy||'复制设备码'}</button>
    {fallback&&<input aria-label="复制设备码" value={device.code} readOnly onFocus={e=>e.currentTarget.select()}/>}
    <div className="pair-next">
      <h2>在电脑上核对数字并确认授权</h2>
      <p>再用下方按钮扫码，报告会自动打开并记住此浏览器。仅限自己的私人设备。</p>
      <Reader front={false} accept={receive} off={busy}/>
    </div>
    {error&&<p role="alert">{error}</p>}
    <button className="pair-text" disabled={busy} onClick={cancel}>取消配对</button>
  </>
}
function Pairing({fragment}:{fragment:string}){
  const [state,change]=React.useState<'ready'|'checking'|'bad'|'new'>(token()?'checking':'new')
  React.useEffect(()=>{
    const t=token()
    if(t)void validate(t).then(()=>change('ready'),()=>change('bad'))
  },[])
  if(window.top!==window.self||!window.isSecureContext)return <p role="alert">请在系统浏览器中单独打开安全的配对页。</p>
  const response=!!fragment&&fragment!=='start'
  if(state==='checking')return <p>正在核对本机访问权限…</p>
  if(state==='bad')return <><h1>请先核实本机权限</h1><p>当前无法打开已加密的报告，请检查网络或重新解锁。</p>
    <a href={holdings} className="pair-action">打开持仓页</a><button className="pair-text" onClick={forget}>锁定本机，重新配对</button></>
  if(state==='ready'&&response)return <><Check size={32}/><h1>本机已解锁</h1><p>无需重复扫码。</p><a className="pair-action" href={holdings}>查看持仓</a></>
  return state==='ready'?<Sender/>:<Receiver incoming={response?fragment:''}/>
}
export function mount(host:HTMLElement,fragment:string){
  document.body.classList.add('pair-page')
  createRoot(host).render(<main className="pair-wrap">
    <div className="pair-top"><a href={holdings}><ArrowLeft size={16}/> 我的持仓</a><span><Smartphone size={17}/> 投资观察</span></div>
    <section className="pair-sheet"><Pairing fragment={fragment}/></section>
    <p className="pair-privacy"><ShieldCheck size={16}/>两台设备在本地配对，摄像头画面不上传。</p>
  </main>)
}
