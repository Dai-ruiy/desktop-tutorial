import React from 'react'
import qr from 'qrcode-generator'
import {Camera,ImagePlus} from 'lucide-react'

export function Code({value,label}:{value:string;label:string}){
  const {d,size}=React.useMemo(()=>{
    const q=qr(0,'M')
    q.addData(value,'Byte')
    q.make()
    const n=q.getModuleCount()
    let d=''
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      if(q.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1Z'
    }
    return {d,size:n+8}
  },[value])
  return <svg className="pair-qr" role="img" aria-label={label} viewBox={'0 0 '+size+' '+size} shapeRendering="crispEdges">
    <rect width={size} height={size} fill="white"/><path d={d} fill="#0e2520"/>
  </svg>
}
async function readImage(source:HTMLVideoElement|HTMLImageElement,canvas:HTMLCanvasElement){
  const width=source instanceof HTMLVideoElement?source.videoWidth:source.naturalWidth
  const height=source instanceof HTMLVideoElement?source.videoHeight:source.naturalHeight
  if(!width||!height)return
  const scale=Math.min(1,(source instanceof HTMLVideoElement?960:1700)/Math.max(width,height))
  const w=Math.round(width*scale),h=Math.round(height*scale)
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const context=canvas.getContext('2d',{willReadFrequently:true})!
  context.drawImage(source,0,0,w,h)
  const decode=(await import('jsqr')).default
  return decode(context.getImageData(0,0,w,h).data,w,h,{inversionAttempts:'dontInvert'})?.data
}
export function Reader({front,accept,off}:{front:boolean;accept:(s:string)=>void;off?:boolean}){
  const [scan,scanning]=React.useState(false),[error,setError]=React.useState('')
  const video=React.useRef<HTMLVideoElement>(null)
  const handler=React.useRef(accept)
  handler.current=accept
  React.useEffect(()=>{
    if(!scan||off)return
    const view=video.current!,canvas=document.createElement('canvas')
    let stream:MediaStream|undefined,timer:number|undefined,stopped=false
    const stop=()=>{
      stopped=true
      clearTimeout(timer)
      stream?.getTracks().forEach(t=>t.stop())
      view.srcObject=null
    }
    const hide=()=>{if(document.hidden){stop();scanning(false)}}
    const failed=()=>{
      if(stopped)return
      stop();scanning(false)
      setError(front?'摄像头不可用，请允许相机权限，或改用设备码。':'相机不可用，可用系统相机扫码，在同一浏览器打开，或选择授权码图片。')
    }
    async function frame(){
      if(stopped)return
      try{
        const result=await readImage(view,canvas)
        if(stopped)return
        if(result){
          stop();scanning(false);handler.current(result)
        }else timer=window.setTimeout(frame,135)
      }catch{failed()}
    }
    async function run(){
      try{
        stream=await navigator.mediaDevices.getUserMedia({
          audio:false,video:{facingMode:{ideal:front?'user':'environment'},width:{ideal:1280},height:{ideal:720}}
        })
        if(stopped){stop();return}
        view.srcObject=stream
        await view.play()
        if(!stopped)view.scrollIntoView({block:'center'})
        void frame()
      }catch{failed()}
    }
    document.addEventListener('visibilitychange',hide)
    window.addEventListener('pagehide',stop)
    void run()
    return ()=>{
      document.removeEventListener('visibilitychange',hide)
      window.removeEventListener('pagehide',stop)
      stop()
    }
  },[scan,front,off])
  async function image(file?:File){
    if(!file)return
    setError('')
    if(file.size>16*1024*1024||!/^image\/(jpeg|png|webp)$/.test(file.type)){
      setError('请选择 16 MB 内的 PNG、JPG 或 WebP 图片。');return
    }
    const url=URL.createObjectURL(file)
    try{
      const img=new Image()
      img.src=url
      await img.decode()
      const value=await readImage(img,document.createElement('canvas'))
      if(!value)throw Error()
      handler.current(value)
    }catch{setError('没有识别出二维码，请换一张清晰的图片。')}
    finally{URL.revokeObjectURL(url)}
  }
  return <div className="pair-reader">
    {scan&&!off&&<div className="pair-view"><video autoPlay muted playsInline ref={video} aria-label="扫码预览"/></div>}
    <button type="button" className="pair-action" disabled={off} onClick={()=>{setError('');scanning(!scan)}}>
      <Camera size={18}/>{scan?'停止扫描':front?'用电脑扫描手机设备码':'扫描电脑授权码'}
    </button>
    {!scan&&<label className="pair-photo"><ImagePlus size={16}/>从图片识别
      <input aria-label="从图片识别" type="file" accept="image/png,image/jpeg,image/webp" disabled={off} onChange={e=>{
        const f=e.target.files?.[0];e.target.value='';void image(f)
      }}/>
    </label>}
    {error&&<p role="alert">{error}</p>}
  </div>
}
