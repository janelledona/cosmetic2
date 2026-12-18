import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths: Record<string,string> = {
  sparkle:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z M20 2v4m-2-2h4',
  settings:'M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4',
  dashboard:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z', box:'M12 22 3 17V7l9-5 9 5v10l-9 5z M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  layers:'m12 2 10 5-10 5L2 7l10-5z M2 12l10 5 10-5M2 17l10 5 10-5', transfer:'M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4',
  bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0', truck:'M2 5h13v12H2z M15 9h4l3 4v4h-7 M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  clipboard:'M8 4H5a2 2 0 0 0-2 2v14h18V6a2 2 0 0 0-2-2h-3M8 2h8v5H8z M8 12h8m-8 4h6', chart:'M3 3v18h18M7 16l4-5 4 2 6-7', bars:'M3 3v18h18M8 17v-5m5 5V7m5 10V4', calendar:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',
  chevron:'m6 9 6 6 6-6', right:'m9 6 6 6-6 6', plus:'M12 5v14M5 12h14', arrow:'M4 12h15m-6-6 6 6-6 6', warning:'M10.3 4 2 19h20L13.7 4a2 2 0 0 0-3.4 0zM12 9v4m0 3h.01', clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  peso:'M7 21V4h6a5 5 0 0 1 0 10H7M4 8h16M4 11h16', up:'m3 17 6-6 4 4 7-8m-5 0h5v5', down:'m3 7 6 6 4-4 7 8m-5 0h5v-5', grid:'M3 3h18v18H3zM3 9h18M9 9v12',
  user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', shield:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', database:'M21 6c0 2-4 4-9 4S3 8 3 6s4-4 9-4 9 2 9 4zM3 6v12c0 2 4 4 9 4s9-2 9-4V6M3 12c0 2 4 4 9 4s9-2 9-4',
  menu:'M3 6h18M3 12h18M3 18h18', close:'m6 6 12 12M18 6 6 18', search:'M15.5 15.5 21 21M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z', check:'m5 12 4 4L19 6', eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5', logout:'M10 3H4v18h6m4-15 6 6-6 6m6-6H9',
}
function Icon({name, size=19, className=''}:{name:string,size?:number,className?:string}) {
  return <svg aria-hidden="true" className={`shrink-0 ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.box}/></svg>
}
const card='rounded-xl border border-edge bg-white shadow-[0_2px_5px_#3e142504]'
const field='min-h-11 w-full rounded-lg border border-[#e4d9de] bg-white px-3 py-2 text-ink placeholder:text-muted hover:border-[#bda8b3]'
const link='inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-semibold text-rosebrand hover:bg-blush'
function Button({children,onClick,icon,kind='secondary',type='button',disabled=false}:{children?:ReactNode,onClick?:()=>void,icon?:string,kind?:string,type?:'button'|'submit',disabled?:boolean}) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3.5 font-semibold transition-colors active:scale-[.98] disabled:cursor-not-allowed disabled:border-edge disabled:bg-[#f4edf0] disabled:text-muted ${kind==='primary'?'border-[#aa385b] bg-[#aa385b] text-white hover:bg-[#8d2849]':kind==='danger'?'border-[#f3c9cd] bg-[#fff1f1] text-[#9b263b] hover:bg-[#ffe3e6]':'border-[#e8dfe3] bg-white text-ink hover:bg-[#faf1f4]'}`}>{icon&&<Icon name={icon} size={17}/ >}{children}</button>
}
const tones:Record<string,string>= {rose:'bg-[#f9eaf0] text-[#a13b5b]', amber:'bg-[#fff2d9] text-[#82500c]', green:'bg-[#e8f5ec] text-[#256643]', red:'bg-[#fdebed] text-[#9c2b41]', blue:'bg-[#e9effe] text-[#345899]', dark:'bg-[#402e3b] text-white', neutral:'bg-[#f2edf0] text-[#63525f]'}
function Badge({children,tone='neutral',icon}:{children:ReactNode,tone?:string,icon?:string}) {
  return <span className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{icon?<Icon name={icon} size={12}/>:<span aria-hidden="true" className="size-1.5 rounded-full bg-current"/>}{children}</span>
}
function Tile({icon,tone='rose',className=''}:{icon:string,tone?:string,className?:string}) {return <span className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${tones[tone]} ${className}`}><Icon name={icon} size={20}/></span>}
function Field({label,children}:{label:string,children:ReactNode}) {return <label className="grid content-start gap-1.5 font-medium">{label}{children}</label>}
function Select({options,value,onChange,name,label}:{options:(string|[string,string])[],value?:string,onChange?:(x:string)=>void,name?:string,label?:string}) {
  return <select aria-label={label} className={field} name={name} value={value} onChange={e=>onChange?.(e.target.value)}>{options.map(o=>typeof o==='string'?<option key={o}>{o}</option>:<option key={o[0]} value={o[0]}>{o[1]}</option>)}</select>
}
function Modal({title,close,children}:{title:string,close:()=>void,children:ReactNode}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=ref.current; el?.showModal(); return ()=>el?.close()},[title])
  return <dialog ref={ref} aria-labelledby="dialog-heading" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} className="m-auto max-h-[90dvh] w-[min(680px,calc(100%-24px))] overflow-auto rounded-2xl border border-edge bg-white p-0 text-ink shadow-2xl backdrop:bg-[#2e1f2b]/45"><div className="p-5 sm:p-6"><div className="mb-5 flex items-center justify-between gap-3"><h2 id="dialog-heading" className="text-xl font-bold">{title}</h2><button aria-label="Close dialog" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-blush"><Icon name="close"/></button></div>{children}</div></dialog>
}
function Table({columns,rows,pageSize}:{columns:string[],rows:ReactNode[][],pageSize?:number}) {
  const [sort,setSort]=useState<{i:number,reverse:boolean}|null>(null)
  const [pageIndex,setPageIndex]=useState(0)
  const text=(n:ReactNode):string=>typeof n==='string'||typeof n==='number'?String(n):Array.isArray(n)?n.map(text).join(' '):n&&typeof n==='object'&&'props' in n?text((n.props as {children?:ReactNode}).children):''
  const sorted=sort?[...rows].sort((a,b)=>text(a[sort.i]).localeCompare(text(b[sort.i]),undefined,{numeric:true})*(sort.reverse?-1:1)):rows
  const pageCount=pageSize?Math.max(1,Math.ceil(rows.length/pageSize)):1
  const current=Math.min(pageIndex,pageCount-1)
  const start=pageSize?current*pageSize:0
  const data=pageSize?sorted.slice(start,start+pageSize):sorted
  return <div className={`${card} overflow-hidden`}>
    <div className="overflow-x-auto" tabIndex={0} aria-label="Scrollable data table"><table className="w-full border-collapse text-left"><thead className="bg-[#fcf8fa] text-muted"><tr>{columns.map((c,i)=><th key={c} aria-sort={sort?.i===i?(sort.reverse?'descending':'ascending'):undefined} className="whitespace-nowrap px-3"><button onClick={()=>{setPageIndex(0);setSort({i,reverse:sort?.i===i&&!sort.reverse})}} className="flex min-h-11 items-center gap-1 font-semibold">{c}<Icon name="chevron" size={12} className={sort?.i===i&&sort.reverse?'rotate-180':''}/></button></th>)}</tr></thead><tbody>{data.map((row,i)=><tr className="border-t border-edge hover:bg-[#fffafc]" key={i}>{row.map((cell,j)=><td className="px-3 py-2 align-middle" key={j}>{cell}</td>)}</tr>)}</tbody></table></div>
    {!rows.length&&<div className="grid justify-items-center gap-2 p-10 text-center"><Tile icon="search"/><b>No records found</b><p className="text-muted">Try changing your filters or adding a record.</p></div>}
    {pageSize&&<nav aria-label="Product pagination" className="flex flex-wrap items-center justify-between gap-3 border-t border-edge px-4 py-3">
      <p className="text-muted" aria-live="polite">{rows.length?`Showing ${start+1}–${start+data.length} of ${rows.length} products`:'0 products'}</p>
      <div className="flex flex-wrap items-center gap-2"><Button disabled={current===0} onClick={()=>setPageIndex(current-1)}>Previous</Button><span className="px-1 font-medium text-muted">Page {current+1} of {pageCount}</span><Button disabled={current>=pageCount-1} onClick={()=>setPageIndex(current+1)}>Next <Icon name="right" size={15}/></Button></div>
    </nav>}
  </div>
}
const categories=['Skincare','Makeup','Perfume','Accessories']
const roles=['Operations Manager','Inventory Staff','Procurement Officer','System Administrator'] as const
type Role=typeof roles[number]
type Product={sku:string,name:string,brand:string,category:string,variant:string,price:number,reorder:number,storage:string}
type Batch={id:string,sku:string,made:string,expires:string,qty:number}
type Supplier={id:number,name:string,contact:string,address:string,lead:number,terms:string,minimum:number,rate:number}
type Line={sku:string,qty:number,cost:number}
type PO={id:string,supplier:number,status:string,lines:Line[],date:string,created:string,approved?:string,comment?:string,received?:string}
type Tx={batch:string,type:string,qty:number,time:string,user:string}
const today=new Date()
today.setHours(0,0,0,0)
const iso=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
const dateAt=(n:number)=>{const d=new Date(today);d.setDate(d.getDate()+n);return iso(d)}
const dateLabel=(s:string)=>new Date(`${s}T12:00:00`).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
const days=(s:string)=>Math.round((new Date(`${s}T00:00:00`).getTime()-today.getTime())/86400000)
const currency={style:'currency',currency:'PHP'} as const
const money=new Intl.NumberFormat('en-PH',{...currency,maximumFractionDigits:0}).format
const cost=new Intl.NumberFormat('en-PH',currency).format
const chartMoney=new Intl.NumberFormat('en-PH',{...currency,notation:'compact',maximumFractionDigits:1}).format
const timeNow=()=>new Date().toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})
const seedProducts:Product[]=[
  {sku:'SK-1042',name:'Hydra Glow Serum 30ml',brand:'Lumière',category:'Skincare',variant:'30 ml',price:48,reorder:30,storage:'Cool, dry place'},
  {sku:'MK-2008',name:'Velvet Matte Lipstick',brand:'Petal & Co.',category:'Makeup',variant:'Rose Nude',price:26,reorder:25,storage:'Room temperature'},
  {sku:'PF-3012',name:'Rose Veil Eau de Parfum',brand:'Maison Bloom',category:'Perfume',variant:'50 ml',price:92,reorder:18,storage:'Away from sunlight'},
  {sku:'AC-4016',name:'Soft Sculpt Brush Set',brand:'Studio Sable',category:'Accessories',variant:'5-piece set',price:36,reorder:20,storage:'Dry place'},
  {sku:'SK-1051',name:'Cloud Barrier Cream',brand:'Lumière',category:'Skincare',variant:'50 ml',price:54,reorder:16,storage:'Cool, dry place'},
  {sku:'MK-2030',name:'Dew Drop Liquid Blush',brand:'Petal & Co.',category:'Makeup',variant:'Peach Veil',price:32,reorder:24,storage:'Room temperature'},
  {sku:'SK-1058',name:'Silk Cleanse Balm',brand:'Lumière',category:'Skincare',variant:'100 ml',price:40,reorder:18,storage:'Room temperature'},
  {sku:'PF-3018',name:'Amber Mist Eau de Parfum',brand:'Maison Bloom',category:'Perfume',variant:'50 ml',price:88,reorder:15,storage:'Away from sunlight'},
]
const seedBatches:Batch[] = [[0,18,42],[1,25,28],[2,178,712],[3,230,265],[4,62,12],[5,-4,36],[6,144,801],[7,320,139],[0,270,126],[1,200,14]].map(([i,d,q],j)=>({id:`BT-${2401+j}`,sku:seedProducts[i].sku,made:dateAt(d-420),expires:dateAt(d),qty:q}))
const seedSuppliers:Supplier[]=[
  {id:1,name:'Lumière Laboratories',contact:'Client Services',address:'18 Wren Lane, Brookvale',lead:4,terms:'Net 30',minimum:24,rate:98},
  {id:2,name:'Petal & Co. Beauty',contact:'Wholesale Desk',address:'62 Maple Walk, Alderwick',lead:6,terms:'Net 30',minimum:48,rate:94},
  {id:3,name:'Maison Bloom',contact:'Trade Support',address:'4 Iris Court, Bellmere',lead:8,terms:'Net 45',minimum:12,rate:92},
  {id:4,name:'Studio Sable',contact:'Order Services',address:'31 Oak Mews, Fairgrove',lead:5,terms:'Net 15',minimum:20,rate:96},
]
const seedPOs:PO[]=[
  {id:'PO-2026-018',supplier:1,status:'Awaiting Approval',lines:[{sku:'SK-1051',qty:48,cost:31}],date:dateAt(4),created:'Demo Buyer'},
  {id:'PO-2026-017',supplier:2,status:'Sent',lines:[{sku:'MK-2030',qty:60,cost:18}],date:dateAt(6),created:'Demo Buyer',approved:'Demo Manager'},
  {id:'PO-2026-016',supplier:3,status:'Draft',lines:[{sku:'PF-3012',qty:24,cost:51}],date:dateAt(10),created:'Demo Buyer'},
  {id:'PO-2026-015',supplier:1,status:'Closed',lines:[{sku:'SK-1058',qty:84,cost:24}],date:dateAt(-4),created:'Demo Buyer',approved:'Demo Manager'},
]
const poTone:Record<string,string>={'Awaiting Approval':'amber',Sent:'blue',Delivered:'green',Closed:'green',Rejected:'red',Draft:'neutral'}
const expiry=(n:number)=>n<0?['Expired','dark']:n<=30?['Critical','red']:n<=90?['Expiring soon','amber']:['Healthy','green']
const nav=[
  {label:'WORKSPACE',items:[['Dashboard','dashboard'],['Products','box'],['Inventory','layers'],['Stock Transactions','transfer'],['Alerts','bell']]},
  {label:'PROCUREMENT',items:[['Suppliers','truck'],['Purchase Orders','clipboard']]},
  {label:'INSIGHTS',items:[['Reports & Analytics','bars']]},
  {label:'ADMINISTRATION',items:[['User Management','user'],['Audit Log','shield'],['Database Backup','database']]},
]
const allowed:Record<Role,string[]>={
  'Operations Manager':['Dashboard','Products','Inventory','Stock Transactions','Alerts','Suppliers','Purchase Orders','Reports & Analytics'],
  'Inventory Staff':['Dashboard','Products','Inventory','Stock Transactions','Alerts','Purchase Orders'],
  'Procurement Officer':['Dashboard','Alerts','Suppliers','Purchase Orders'],
  'System Administrator':['Dashboard','User Management','Audit Log','Database Backup'],
}
const reportNames=['Current Inventory Status','Low-Stock Items','Fast-Moving','Slow-Moving','Pending POs','Supplier Performance','Sales Trend','Demand Forecast','Inventory Transactions','Supply Chain Performance']
function download(filename:string,data:string,type:string) {
  const uri=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=uri;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(uri),1000)
}
function Brand(){return <div className="flex items-center gap-3"><div className="grid size-10 place-items-center rounded-[11px] bg-[#e688a3] text-[#392333]"><Icon name="sparkle" size={22}/></div><div><div className="text-[21px] font-bold leading-tight tracking-[-.6px] text-white">Veloura</div><div className="mt-0.5 text-xs font-medium tracking-wide text-[#e1cbd8]">Supply Chain Suite</div></div></div>}
function Legend({color,children,dashed=false}:{color:string,children:ReactNode,dashed?:boolean}) {return <span className="inline-flex items-center gap-2 text-muted"><span className={`inline-block w-4 border-t-2 ${dashed?'border-dashed':''}`} style={{borderColor:color}}/>{children}</span>}
const historyUnits=[195,220,210,278,263,331,306,367,345,407,391,465]
function LineChart({forecast=false,range='Last 6 months',delta=0}:{forecast?:boolean,range?:string,delta?:number}) {
  const ref=useRef<SVGSVGElement>(null)
  const [width,setWidth]=useState(544)
  useEffect(()=>{const el=ref.current;if(!el)return;const ro=new ResizeObserver(([entry])=>setWidth(Math.max(220,entry.contentRect.width)));ro.observe(el);return()=>ro.disconnect()},[])
  const id=forecast?'forecast':'sales'
  const count=range==='Last 3 months'?3:6
  const values=historyUnits.slice(-count*2).map((v,i)=>v+(i===count*2-1?delta:0))
  const max=Math.max(500,Math.ceil((Math.max(...values)+(forecast?55:0))/100)*100)
  const y=(v:number)=>153-v/max*134
  const left=51,right=width-12,span=right-left,split=left+span*.60
  const x=(i:number)=>left+i/(values.length-1)*(forecast?split-left:span)
  const points=values.map((v,i)=>[x(i),y(v)])
  const line=points.map(([a,b],i)=>{if(!i)return `M${a} ${b}`;const [p,q]=points[i-1];const mid=(p+a)/2;return `C${mid} ${q} ${mid} ${b} ${a} ${b}`}).join(' ')
  const labels=Array.from({length:count+(forecast?2:0)},(_,i)=>{const d=new Date(today.getFullYear(),today.getMonth()-count+1+i,1);return d.toLocaleDateString('en-US',{month:'short'})})
  return <svg ref={ref} className="h-[182px] w-full overflow-visible" viewBox={`0 0 ${width} 180`} role="img" aria-label={forecast?'Projected monthly demand with dashed forecast':'Monthly sales trend over the selected period'} preserveAspectRatio="none">
    <defs><linearGradient id={`fill-${id}`} x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#e28ba7" stopOpacity=".27"/><stop offset="1" stopColor="#e28ba7" stopOpacity=".025"/></linearGradient></defs>
    {Array.from({length:5},(_,i)=>{const v=max*(4-i)/4;return <g key={i}><text x="0" y={y(v)+4} fill="#6d6069" fontSize="12">{forecast?Math.round(v):chartMoney(v*100)}</text><path d={`M${left} ${y(v)}H${right}`} stroke="#eee7eb" strokeDasharray={i===4?undefined:'4 4'}/></g>})}
    <path d={`${line}L${x(values.length-1)} 153L${left} 153Z`} fill={`url(#fill-${id})`}/>
    <path d={line} fill="none" stroke="#c45177" strokeWidth="2.8" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
    {points.map(([a,b],i)=><circle key={i} cx={a} cy={b} r={3.6} fill="white" stroke="#bd486d" strokeWidth="2"><title>{forecast?`${values[i]} units`:money(values[i]*100)}</title></circle>)}
    {forecast&&<><path d={`M${split} 18V153`} stroke="#d8c6d4" strokeDasharray="4 4"/><path d={`M${split} ${y(values.at(-1)!)} Q${split+span*.11} ${y(values.at(-1)!-12)} ${split+span*.20} ${y(values.at(-1)!+23)} T${right} ${y(values.at(-1)!+52)}`} fill="none" stroke="#805b96" strokeWidth="2.6" strokeDasharray="6 5" vectorEffect="non-scaling-stroke"/><circle cx={right} cy={y(values.at(-1)!+52)} r="4" fill="white" stroke="#805b96" strokeWidth="2"/></>}
    {labels.map((m,i)=>((width>380||i%2===0||i===labels.length-1)&&!(width<=380&&i===labels.length-2&&i%2===0))&&<text key={i} x={left+i/(labels.length-1)*span} y="174" textAnchor={i===0?'start':i===labels.length-1?'end':'middle'} fill="#6d6069" fontSize="12">{m}</text>)}
  </svg>
}
function Panel({title,note,children,action}:{title:string,note?:string,children:ReactNode,action?:ReactNode}) {return <section className={`${card} min-w-0 p-4 sm:p-5`}><div className="mb-4 flex flex-wrap items-start justify-between gap-x-2 gap-y-1"><div><h2 className="text-base font-bold tracking-[-.2px]">{title}</h2>{note&&<p className="mt-1 text-muted">{note}</p>}</div>{action}</div>{children}</section>}
function Bars({data,colors=['#c65b7e','#d9b8d3']}:{data:{name:string,a:number,b:number}[],colors?:string[]}) {
  const max=Math.max(1,...data.map(d=>Math.max(d.a,d.b)))
  return <div className="grid gap-3">{data.map(d=><div key={d.name} className="grid grid-cols-[minmax(78px,110px)_1fr] items-center gap-3"><span className="text-muted">{d.name}</span><div className="grid gap-1">{[d.a,d.b].map((v,i)=><div key={i} className="flex items-center gap-2"><span className="h-2 rounded-full" style={{width:`${v/max*84}%`,background:colors[i]}}/><span className="text-xs font-semibold">{v}</span></div>)}</div></div>)}</div>
}
function Login({enter}:{enter:(role:Role)=>void}) {
  const [visible,setVisible]=useState(false),[error,setError]=useState('')
  return <div className="grid min-h-dvh lg:grid-cols-[1.04fr_1fr]"><section className="relative isolate overflow-hidden bg-[#322331] p-8 text-white lg:p-14"><Brand/><div className="relative z-10 mt-12 max-w-xl lg:mt-24"><span className="text-sm font-semibold tracking-[.19em] text-[#f4a9be]">THE BEAUTY SUPPLY CHAIN SUITE</span><h1 className="mt-4 text-4xl font-bold tracking-[-.05em] lg:text-6xl">Good stock.<br/>Great glow.</h1><p className="mt-5 max-w-sm text-base leading-relaxed text-[#eed9e4]">Track every batch, anticipate demand, and keep the products your customers love on the shelf.</p></div><svg aria-hidden="true" className="pointer-events-none mx-auto mt-2 hidden max-h-[410px] w-full lg:block" viewBox="0 0 560 360" fill="none"><defs><linearGradient id="bottle" x1="0" x2="1"><stop stopColor="#ac597a"/><stop offset="1" stopColor="#f4b1c5"/></linearGradient></defs><circle cx="281" cy="187" r="144" stroke="#704d65"/><circle cx="281" cy="187" r="174" stroke="#634559" strokeDasharray="4 8"/><ellipse cx="280" cy="310" rx="189" ry="28" fill="#513348"/><g transform="translate(115 145) rotate(-15 50 80)"><rect x="22" y="0" width="65" height="43" rx="9" fill="#f6c3d3"/><rect x="4" y="37" width="102" height="129" rx="20" fill="url(#bottle)"/><rect x="22" y="78" width="65" height="49" rx="4" fill="#fbe3eb"/><path d="M35 96h39m-32 12h25" stroke="#995775" strokeWidth="2"/></g><g transform="translate(222 69)"><rect x="31" y="0" width="56" height="31" rx="12" fill="#ef9fb9"/><rect x="23" y="23" width="72" height="40" rx="8" fill="#ffd5e1"/><rect x="0" y="56" width="118" height="175" rx="26" fill="url(#bottle)"/><rect x="18" y="114" width="82" height="63" rx="4" fill="#ffe4ec"/><path d="M32 140h54m-45 12h36" stroke="#995775" strokeWidth="2"/></g><g transform="translate(369 151) rotate(15 30 75)"><path d="M12 45V15Q15 5 45 0V45" fill="#f09cb7"/><rect x="5" y="39" width="48" height="35" rx="5" fill="#ffccdb"/><rect x="0" y="70" width="58" height="93" rx="8" fill="#8e476a"/><path d="M0 87h58" stroke="#fac3d5" strokeWidth="5"/></g><path d="M423 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM112 89l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#f0a6bd"/></svg></section><section className="grid place-items-center p-5 sm:p-10"><form className={`${card} w-full max-w-[440px] p-6 sm:p-8`} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget); if(f.get('email')!=='demo@veloura.example'||String(f.get('password')).trim()===''){setError('Use the demo email and enter any non-empty placeholder password.');return}enter(f.get('role') as Role)}}><Tile icon="shield"/><h2 className="mt-4 text-3xl font-bold tracking-tight">Welcome back</h2><p className="mt-2 text-muted">Sign in to your Veloura workspace.</p><div className="mt-6 grid gap-4"><Field label="Email address"><input className={field} name="email" type="email" placeholder="demo@veloura.example" required/></Field><Field label="Password"><div className="relative"><input className={`${field} pr-12`} name="password" placeholder="Enter a demo placeholder" type={visible?'text':'password'} required/><button type="button" aria-label={visible?'Hide password':'Show password'} aria-pressed={visible} onClick={()=>setVisible(!visible)} className="absolute right-0 top-0 grid size-11 place-items-center rounded-lg text-muted hover:bg-blush"><Icon name="eye"/></button></div></Field><Field label="Demo role"><Select name="role" options={[...roles]}/></Field>{error&&<p role="alert" className="font-semibold text-[#9c2b41]">{error}</p>}<Button kind="primary" type="submit" icon="arrow">Sign in</Button><p className="rounded-lg bg-blush p-3 text-muted">Prototype only. Use <b className="break-all">demo@veloura.example</b> and any placeholder. Don’t enter real credentials.</p></div></form></section></div>
}

export default function App() {
  const [role,setRole]=useState<Role|null>('Operations Manager')
  const [page,setPage]=useState('Dashboard')
  const [side,setSide]=useState(false),[account,setAccount]=useState(false)
  const [products,setProducts]=useState(seedProducts),[batches,setBatches]=useState(seedBatches),[suppliers,setSuppliers]=useState(seedSuppliers),[orders,setOrders]=useState(seedPOs)
  const [tx,setTx]=useState<Tx[]>(()=>[
    {batch:'BT-2403',type:'Stock-in',qty:120,time:dateLabel(dateAt(-1)),user:'Demo Clerk'},
    {batch:'BT-2401',type:'Sale',qty:8,time:dateLabel(dateAt(-2)),user:'Demo Clerk'},
    {batch:'BT-2402',type:'Sale',qty:5,time:dateLabel(dateAt(-3)),user:'Demo Clerk'},
  ])
  const [read,setRead]=useState<string[]>([])
  const [users,setUsers]=useState(roles.map((r,i)=>({id:i+1,name:['Demo Manager','Demo Clerk','Demo Buyer','Demo Admin'][i],email:`${['manager','inventory','buyer','admin'][i]}@veloura.example`,role:r})))
  const [audit,setAudit]=useState<{user:string,action:string,time:string}[]>([])
  const [query,setQuery]=useState(''),[category,setCategory]=useState('All categories'),[status,setStatus]=useState('All statuses')
  const [from,setFrom]=useState(''),[to,setTo]=useState(''),[range,setRange]=useState('Last 6 months')
  const [tab,setTab]=useState('All'),[report,setReport]=useState(reportNames[0])
  const [modal,setModal]=useState<{kind:string,id?:string}|null>(null),[error,setError]=useState(''),[toast,setToast]=useState('')
  const [moveSku,setMoveSku]=useState(''),[moveBatch,setMoveBatch]=useState(''),[moveType,setMoveType]=useState('Stock-in'),[qty,setQty]=useState('')
  const [lines,setLines]=useState<Line[]>([]),[receive,setReceive]=useState<Record<number,string>>({})
  const [showSkeleton,setShowSkeleton]=useState(false)
  const [productPageSize,setProductPageSize]=useState(5)
  const skRef=useRef<number|undefined>(undefined)
  const toastRef=useRef<number|undefined>(undefined)
  const profile=users.find(u=>u.role===role)
  const user=profile?.name||'Demo User'
  const can=(p:string)=>!!role&&allowed[role].includes(p)
  const canOrder=role==='Operations Manager'||role==='Procurement Officer'
  const canReceive=role==='Operations Manager'||role==='Inventory Staff'
  const manager=role==='Operations Manager'
  const showToast=(msg:string)=>{setToast(msg);window.clearTimeout(toastRef.current);toastRef.current=window.setTimeout(()=>setToast(''),3500)}
  const record=(msg:string)=>{setAudit(a=>[{user,action:msg,time:timeNow()},...a]);showToast(msg)}
  function go(p:string){setPage(p);setSide(false);setAccount(false);setQuery('');setCategory('All categories');setStatus('All statuses');setFrom('');setTo('');setTab('All');setError('');setModal(null);window.scrollTo(0,0)}
  const switchRole=(r:Role)=>{setRole(r);go('Dashboard')}
  const open=(kind:string,id?:string)=>{setError('');setModal({kind,id})}
  const close=()=>{setError('');setModal(null)}
  const product=(sku:string)=>products.find(p=>p.sku===sku)
  const supplier=(id:number)=>suppliers.find(s=>s.id===id)?.name||'Supplier'
  const total=(o:PO)=>o.lines.reduce((n,l)=>n+l.qty*l.cost,0)
  const stock=(sku:string)=>batches.filter(b=>b.sku===sku&&days(b.expires)>=0).reduce((n,b)=>n+b.qty,0)
  const low=products.filter(p=>stock(p.sku)<=p.reorder)
  const risk=batches.filter(b=>days(b.expires)<=90&&b.qty>0)
  const critical=risk.filter(b=>days(b.expires)<=30)
  const valuation=(items:Batch[])=>items.reduce((n,b)=>n+b.qty*(product(b.sku)?.price||0),0)
  const pending=orders.filter(o=>!['Closed','Rejected','Delivered'].includes(o.status))
  const selectedOrder=orders.find(o=>o.id===modal?.id)
  const matches=(...v:(string|number)[])=>v.join(' ').toLowerCase().includes(query.trim().toLowerCase())
  const inDates=(date:string)=>(!from||date>=from)&&(!to||date<=to)
  const dateControls=<><input aria-label="Start date" className={field} type="date" value={from} onChange={e=>setFrom(e.target.value)}/><input aria-label="End date" className={field} type="date" value={to} onChange={e=>setTo(e.target.value)}/></>
  const search=(label:string)=><div className="relative"><Icon name="search" className="pointer-events-none absolute left-3 top-3.5 text-muted" size={17}/><input aria-label={label} className={`${field} pl-9`} placeholder={label} value={query} onChange={e=>setQuery(e.target.value)}/></div>
  const catFilter=<Select label="Category" options={['All categories',...categories]} value={category} onChange={setCategory}/>
  const alerts=[
    ...risk.map(b=>({id:`expiry-${b.id}`,name:product(b.sku)?.name||b.sku,batch:b.id,type:'Expiry',tone:expiry(days(b.expires))[1],detail:days(b.expires)<0?`Expired ${-days(b.expires)} days ago`:`Expires in ${days(b.expires)} days`,days:days(b.expires),sku:b.sku})),
    ...low.map(p=>({id:`stock-${p.sku}`,name:p.name,batch:batches.find(b=>b.sku===p.sku)?.id||'—',type:'Low Stock',tone:stock(p.sku)===0?'red':'amber',detail:stock(p.sku)===0?'Stockout':`${stock(p.sku)} available · reorder at ${p.reorder}`,days:0,sku:p.sku})),
  ]
  const unread=alerts.filter(a=>!read.includes(a.id)).length
  const latestDelta=tx.slice(0,Math.max(0,tx.length-3)).filter(t=>t.type==='Sale').reduce((n,t)=>n+t.qty,0)
  const poBadge=(s:string)=><Badge tone={poTone[s]} icon={s==='Awaiting Approval'?'clock':s==='Sent'?'arrow':s==='Delivered'||s==='Closed'?'check':undefined}>{s}</Badge>
  const txTable=(rows:Tx[]) => <Table columns={['Time','User','Batch','Type','Quantity']} rows={rows.map(t=>[t.time,t.user,t.batch,<Badge tone={['Stock-in','Return'].includes(t.type)?'green':['Damage','Disposal'].includes(t.type)?'red':'neutral'}>{t.type}</Badge>,t.qty])}/>
  const startPO=(sku?:string)=>{const p=product(sku||'')||products[0];setLines(p?[{sku:p.sku,qty:Math.max(1,sku?Math.max(24,p.reorder):24),cost:Math.round(p.price*.65)}]:[]);open('newPO',sku)}
  const startMove=(b:Batch)=>{go('Stock Transactions');setMoveSku(b.sku);setMoveBatch(b.id)}
  function handleMove(e:FormEvent){e.preventDefault();setError('');const b=batches.find(b=>b.id===moveBatch&&b.sku===moveSku);const q=Number(qty);const subtract=['Sale','Damage','Disposal'].includes(moveType);if(!b||!Number.isInteger(q)||q===0||(moveType!=='Adjustment'&&q<0)){setError('Select a batch and enter a valid whole quantity.');return}if(b.qty+(subtract?-q:q)<0){setError(`Quantity exceeds available stock (${b.qty} units).`);return}if(moveType==='Sale'&&days(b.expires)<0){setError('Expired stock cannot be sold. Use disposal or adjustment.');return}if(moveType==='Disposal')open('disposal');else saveMovement()}
  function saveMovement(){const q=Number(qty);const subtract=['Sale','Damage','Disposal'].includes(moveType);setBatches(bs=>bs.map(b=>b.id===moveBatch?{...b,qty:b.qty+(subtract?-q:q)}:b));setTx(t=>[{batch:moveBatch,type:moveType,qty:q,time:timeNow(),user},...t]);setQty('');close();record(`${moveType} recorded`)}
  const movementBars=categories.map(name=>{const related=tx.filter(t=>batches.some(b=>b.id===t.batch&&product(b.sku)?.category===name));return {name,a:related.filter(t=>['Stock-in','Return'].includes(t.type)||(t.type==='Adjustment'&&t.qty>0)).reduce((n,t)=>n+t.qty,0),b:related.filter(t=>['Sale','Damage','Disposal'].includes(t.type)||(t.type==='Adjustment'&&t.qty<0)).reduce((n,t)=>n+Math.abs(t.qty),0)}})
  const salesRanks=products.map(p=>({name:p.name,n:tx.filter(t=>t.type==='Sale'&&batches.some(b=>b.id===t.batch&&b.sku===p.sku)).reduce((n,t)=>n+t.qty,0)})).sort((a,b)=>b.n-a.n)
  const availability=products.length?Math.round(products.filter(p=>stock(p.sku)>0).length/products.length*100):0
  const stockouts=low.filter(p=>stock(p.sku)===0).length
  const headings:Record<string,[string,string]>={'Products':['Products','Manage your catalog, categories, and reorder settings.'],'Inventory':['Inventory & Batches','Track stock quantities, batch history, and expiry dates.'],'Stock Transactions':['Stock Transactions','Record stock movements and review the transaction history.'],'Alerts':['Alerts & Notifications','Stay ahead of stock shortages and upcoming expirations.'],'Suppliers':['Suppliers','Manage vendor details, delivery history, and fulfillment.'],'Purchase Orders':['Purchase Orders','Create, approve, and receive purchase orders.'],'Reports & Analytics':['Reports & Analytics','Review your monthly supply chain summary and export reports.'],'User Management':['User Management','Manage demo workspace users and assigned roles.'],'Audit Log':['Audit Log','Review changes made in this prototype session.'],'Database Backup':['Database Backup','Download a snapshot of the current demo data.'],'Design System':['Design System','Reusable Veloura components, tokens, and interaction states.']}
  if(!role)return <Login enter={switchRole}/>
  return <div className="min-h-dvh">
    {side&&<button aria-label="Close navigation" onClick={()=>setSide(false)} className="fixed inset-0 z-30 bg-ink/50 lg:hidden"/>}
    <aside aria-label="Sidebar" className={`fixed inset-y-0 left-0 z-40 flex w-[234px] flex-col overflow-y-auto bg-[#2e1f2b] text-white transition-transform lg:translate-x-0 ${side?'translate-x-0':'-translate-x-full'}`}>
      <div className="px-5 pb-7 pt-6"><Brand/></div>
      <nav aria-label="Workspace navigation" className="flex-1 space-y-6 px-3">{nav.map(group=>{const items=group.items.filter(([p])=>can(p));return items.length>0&&<div key={group.label}><p className="mb-2 px-3 text-xs font-semibold tracking-[.115em] text-[#ceb5c4]">{group.label}</p><div className="grid gap-1">{items.map(([p,i])=><button key={p} aria-current={page===p?'page':undefined} onClick={()=>go(p)} className={`relative flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left font-medium ${page===p?'bg-[#674052] text-[#ffe5ed] before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-r before:bg-[#f5a3bc]':'text-[#f0e2eb] hover:bg-[#493044]'}`}><Icon name={i} size={18}/><span className="flex-1">{p}</span>{p==='Alerts'&&unread>0&&<span className="rounded-full bg-[#e992ac] px-1.5 py-0.5 text-xs font-bold text-ink">{unread}</span>}</button>)}</div></div>})}</nav>
      <button aria-current={page==='Settings'?'page':undefined} onClick={()=>go('Settings')} className={`mx-3 mt-5 flex min-h-11 items-center gap-3 rounded-lg px-3 text-left font-medium ${page==='Settings'?'bg-[#674052] text-[#ffe5ed]':'text-[#f0e2eb] hover:bg-[#493044]'}`}><Icon name="settings" size={18}/>Settings</button>
      <div className="mx-3 mb-4 mt-5 rounded-xl border border-[#604352] bg-[#392735] px-3 py-3"><div className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#91cba7]"/><span className="font-semibold text-[#f4e2eb]">Veloura Workspace</span></div><button onClick={()=>go('Design System')} className="mt-1 flex min-h-11 w-full items-center justify-between rounded-lg text-left text-[#e0c7d5] hover:text-white">Design system<Icon name="right" size={14}/></button></div>
    </aside>
    <div className="min-w-0 lg:ml-[234px]">
      <header className="sticky top-0 z-20 flex h-[70px] items-center justify-between gap-2 border-b border-edge bg-white px-4 sm:px-6 xl:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3"><button aria-label="Open navigation" aria-expanded={side} onClick={()=>setSide(!side)} className="grid size-11 place-items-center rounded-lg hover:bg-blush lg:hidden"><Icon name="menu"/></button><span className="hidden text-muted sm:inline">Workspace</span><Icon name="right" size={14} className="hidden text-muted sm:block"/><span className="truncate font-semibold">{page}</span></div>
        <div className="relative flex shrink-0 items-center gap-2 sm:gap-3">{can('Alerts')&&<button aria-label={`Notifications, ${unread} unread`} onClick={()=>go('Alerts')} className="relative grid size-11 place-items-center rounded-lg text-ink hover:bg-blush"><Icon name="bell" size={20}/>{unread>0&&<span className="absolute right-2.5 top-2 size-2.5 rounded-full border-2 border-white bg-[#c95478]"/>}</button>}<span aria-hidden="true" className="h-8 border-l border-edge"/><button aria-expanded={account} aria-label="Account and demo roles" onClick={()=>setAccount(!account)} className="flex min-h-11 items-center gap-2 rounded-lg px-1 text-left hover:bg-blush sm:px-2"><span className="grid size-9 place-items-center rounded-full bg-[#f4dce5] font-bold text-[#903f5b]">{user.split(' ').map(x=>x[0]).join('')}</span><span className="hidden sm:block"><span className="block font-bold leading-tight">{user}</span><span className="mt-0.5 block text-xs font-semibold text-[#82465f]">{role}</span></span><Icon name="chevron" size={15} className="text-muted"/></button>
        {account&&<div className={`${card} absolute right-0 top-[52px] z-30 w-60 p-2 shadow-lg`} onKeyDown={e=>{if(e.key==='Escape')setAccount(false)}}><p className="px-2 py-1.5 font-semibold text-muted">Switch demo role</p>{roles.map(r=><button key={r} className={`flex min-h-11 w-full items-center justify-between rounded-lg px-2 text-left hover:bg-blush ${r===role?'bg-blush font-bold':''}`} onClick={()=>switchRole(r)}>{r}{r===role&&<Icon name="check" size={16}/>}</button>)}<button className="mt-1 flex min-h-11 w-full items-center gap-2 rounded-lg border-t border-edge px-2 text-left hover:bg-blush" onClick={()=>{go('Dashboard');setRole(null)}}><Icon name="logout" size={17}/>Sign out</button></div>}</div>
      </header>
      <main className="mx-auto max-w-[1690px] space-y-5 px-4 py-6 sm:px-6 xl:px-8 xl:py-7">
        {page==='Dashboard'?<>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#9a4663]"><Icon name="sparkle" size={15}/> {manager?'Operations overview':'Workspace overview'}</div><h1 className="text-[30px] font-bold leading-tight tracking-[-1.25px] sm:text-[34px]">Dashboard</h1><p className="mt-1.5 text-muted">Here’s what’s happening across your supply chain today.</p></div>
            <div className="flex flex-wrap items-center gap-2.5"><div className="relative"><Icon name="calendar" size={17} className="pointer-events-none absolute left-3 top-3.5 text-[#86586d]"/><select aria-label="Dashboard period" value={range} onChange={e=>setRange(e.target.value)} className={`${field} w-auto pl-9 pr-3 font-medium`}><option>Last 6 months</option><option>Last 3 months</option></select></div>{canOrder?<Button icon="plus" kind="primary" onClick={()=>startPO()}>Create PO</Button>:can('Stock Transactions')?<Button icon="plus" kind="primary" onClick={()=>go('Stock Transactions')}>Record movement</Button>:<Button icon={role==='System Administrator'?'user':'clipboard'} kind="primary" onClick={()=>go(role==='System Administrator'?'User Management':'Purchase Orders')}>{role==='System Administrator'?'Manage users':'View orders'}</Button>}</div>
          </div>
          {can('Alerts')&&<section className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-[#f0d5df] bg-[#fcf0f4] px-4 py-2.5"><Tile icon={critical.length||low.length?'warning':'check'} tone={critical.length||low.length?'rose':'green'} className="!bg-[#f6dce6]"/><div className="min-w-[185px] flex-1"><h2 className="font-bold">{critical.length||low.length?'Inventory needs your attention':'Inventory is in good shape'}</h2><p className="mt-0.5 text-muted"><b className="text-[#943752]">{critical.length} critical expiry {critical.length===1?'batch':'batches'}</b> and <b className="text-[#943752]">{low.length} low-stock {low.length===1?'item':'items'}</b> {critical.length||low.length?'need review.':'to review.'}</p></div><button onClick={()=>go('Alerts')} className={link}>Review alerts <Icon name="arrow" size={17}/></button></section>}
          <section aria-label="Key inventory metrics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
            {[
              {label:'Total Inventory Value',value:money(valuation(batches)),icon:'peso',tone:'rose',foot:`${products.length} active SKUs`,mark:'Across all categories',target:'Inventory'},
              {label:'At-Risk Expiring Value',value:money(valuation(risk)),icon:'clock',tone:'amber',foot:`${risk.length} batches`,mark:'Due within 90 days',target:'Alerts'},
              {label:'Open Reorders',value:pending.length,icon:'clipboard',tone:'blue',foot:`${pending.filter(o=>o.status==='Awaiting Approval').length} awaiting`,mark:'Approval required',target:'Purchase Orders'},
              {label:'Low-Stock Items',value:low.length,icon:'layers',tone:'red',foot:`${stockouts} stockouts`,mark:'At or below reorder level',target:'Alerts'},
            ].map(k=><div key={k.label} className={`${card} relative min-w-0 p-4`}><div className="flex items-center justify-between gap-1"><Tile icon={k.icon} tone={k.tone}/>{can(k.target)&&<button aria-label={`View ${k.label}`} className="grid size-11 place-items-center rounded-lg text-muted hover:bg-blush hover:text-rosebrand" onClick={()=>{go(k.target);if(k.icon==='layers')setTab('Low Stock');if(k.icon==='clock')setTab('90 days')}}><Icon name="right" size={17}/></button>}</div><p className="mt-3 font-medium text-muted">{k.label}</p><p className="mt-0.5 text-[29px] font-bold tracking-[-1px] tabular-nums">{k.value}</p><div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1"><Badge tone={k.tone}>{k.foot}</Badge><span className="text-sm text-muted">{k.mark}</span></div></div>)}
          </section>
          {manager||role==='Procurement Officer'?<div className="grid gap-4 lg:grid-cols-2">
            <Panel title="Sales Trend" note="Revenue across the selected period" action={<Tile icon="chart"/>}><LineChart range={range} delta={latestDelta}/><div className="mt-2 flex gap-4"><Legend color="#c45177">Sales revenue</Legend></div></Panel>
            <Panel title="Demand Forecast" note="Historical demand and projected units" action={<Tile icon="up" tone="neutral"/>}><LineChart range={range} forecast delta={latestDelta}/><div className="mt-2 flex flex-wrap gap-x-5 gap-y-1"><Legend color="#c45177">Actual demand</Legend><Legend color="#805b96" dashed>Forecast</Legend></div></Panel>
          </div>:null}
          {can('Purchase Orders')&&<div className="grid gap-4 xl:grid-cols-[1.22fr_1fr]">
            <Panel title="Pending Purchase Orders" note="Orders still in your purchasing pipeline" action={<button className={link} onClick={()=>go('Purchase Orders')}>View all <Icon name="arrow" size={16}/></button>}><div className="divide-y divide-edge">{pending.slice(0,4).map(o=><button className="flex min-h-14 w-full flex-wrap items-center gap-2 rounded-lg py-2 text-left hover:bg-[#fff8fb]" key={o.id} onClick={()=>open('po',o.id)}><Tile icon="clipboard" tone="neutral"/><span className="min-w-32 flex-1"><b className="block">{o.id}</b><span className="text-muted">{supplier(o.supplier)}</span></span>{poBadge(o.status)}<Icon name="right" size={16} className="text-muted"/></button>)}{!pending.length&&<p className="py-5 text-muted">No pending purchase orders.</p>}</div></Panel>
            <Panel title="Supply Chain Performance" note="An operational health snapshot" action={<Tile icon="bars" tone="rose"/>}><div className="grid gap-3">{[['Availability',`${availability}%`,availability,'#589b73'],['Procurement activity',`${pending.length} open`,pending.length/Math.max(1,orders.length)*100,'#b95a7a'],['Stockouts',`${stockouts} items`,stockouts/Math.max(1,products.length)*100,'#c34e63']].map(([label,value,width,c])=><div key={label}><div className="mb-1 flex justify-between gap-2"><span className="text-muted">{label}</span><b>{value}</b></div><div className="h-2 rounded-full bg-[#f2ebef]"><div className="h-2 rounded-full" style={{width:`${width}%`,background:String(c)}}/></div></div>)}</div></Panel>
          </div>}
          {can('Inventory')&&<div className="grid gap-4 lg:grid-cols-2">{manager&&<Panel title="Fast vs Slow Moving Products" note="Units sold per product · top and bottom sellers"><Bars data={categories.map(name=>{const values=salesRanks.filter(v=>products.some(p=>p.name===v.name&&p.category===name)).map(v=>v.n);return {name,a:Math.max(0,...values),b:values.length?Math.min(...values):0}})}/><div className="mt-4 flex flex-wrap gap-3"><Legend color="#c65b7e">Fastest</Legend><Legend color="#d9b8d3">Slowest</Legend></div></Panel>}<Panel title="Stock-in vs Stock-out" note="Recorded movement units by category"><Bars data={movementBars}/><div className="mt-4 flex flex-wrap gap-3"><Legend color="#c65b7e">Stock-in</Legend><Legend color="#d9b8d3">Stock-out</Legend></div></Panel></div>}
          <div className="grid gap-4 lg:grid-cols-2">{can('Suppliers')&&<Panel title="Supplier Performance" note="Average lead time and order fulfillment" action={<button className={link} onClick={()=>go('Suppliers')}>View suppliers <Icon name="arrow" size={16}/></button>}><div className="divide-y divide-edge">{suppliers.slice(0,4).map(s=><button key={s.id} onClick={()=>open('supplier',String(s.id))} className="flex min-h-12 w-full flex-wrap items-center justify-between gap-2 px-1 text-left hover:bg-blush"><b>{s.name}</b><span className="flex items-center gap-3 text-muted">{s.lead} days <Badge tone="green">{s.rate}%</Badge></span></button>)}</div></Panel>}<Panel title="Recent Activity" note="Latest workspace changes">{(audit.length?audit.slice(0,5):tx.slice(0,3).map(t=>({action:`${t.type} · ${t.batch}`,user:t.user,time:t.time}))).map((a,i)=><div className="flex items-center gap-3 border-b border-edge py-2 last:border-0" key={i}><Tile icon="clock" tone="neutral"/><div><b>{a.action}</b><p className="text-muted">{a.user} · {a.time}</p></div></div>)}</Panel></div>
        </>:<>
          <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-bold tracking-[-1px] sm:text-[34px]">{headings[page]?.[0]||page}</h1><p className="mt-1.5 text-muted">{page==='Settings'?'View your Veloura account details.':headings[page]?.[1]}</p></div>
          {page==='Products'&&<Button icon="plus" kind="primary" onClick={()=>open('editProduct')}>Add Product</Button>}
          {page==='Suppliers'&&<Button icon="plus" kind="primary" onClick={()=>open('editSupplier')}>Add Supplier</Button>}
          {page==='Purchase Orders'&&canOrder&&<Button icon="plus" kind="primary" onClick={()=>startPO()}>Create PO</Button>}
          {page==='User Management'&&<Button icon="plus" kind="primary" onClick={()=>open('editUser')}>Add User</Button>}
          {page==='Inventory'&&can('Stock Transactions')&&<Button icon="transfer" kind="primary" onClick={()=>go('Stock Transactions')}>Stock Transaction</Button>}
          {page==='Alerts'&&<Button icon="check" disabled={!unread} onClick={()=>{setRead(alerts.map(a=>a.id));showToast('All alerts marked as read')}}>Mark all as read</Button>}</div>
          {page==='Products'&&<><div className="flex flex-wrap items-center gap-3"><div className="min-w-0 flex-[1_1_220px] sm:max-w-[360px]">{search('Search products…')}</div><div className="w-full sm:w-[210px]">{catFilter}</div><label className="flex items-center gap-2 font-medium text-muted sm:ml-auto"><span className="shrink-0">Products per page</span><Select options={['5','10','20']} value={String(productPageSize)} onChange={value=>setProductPageSize(Number(value))}/></label></div><Table key={`${query}:${category}:${productPageSize}`} pageSize={productPageSize} columns={['SKU','Product Name','Brand','Category','Variant','Unit Price','Reorder Level','Storage Condition','Actions']} rows={products.filter(p=>matches(p.sku,p.name,p.brand,p.variant)&&(category==='All categories'||category===p.category)).map(p=>[p.sku,<b>{p.name}</b>,p.brand,p.category,p.variant,cost(p.price),p.reorder,p.storage,<button className={link} onClick={()=>open('product',p.sku)}>View <Icon name="right" size={14}/></button>])}/></>}
          {page==='Settings'&&<div className="max-w-3xl">
            <Panel title="My Profile" note="Your account and assigned role in Veloura." action={<Tile icon="user"/>}>
              <div className="flex items-center gap-4 rounded-xl border border-[#f0d5df] bg-blush p-4">
                <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-[#f4dce5] text-lg font-bold text-[#903f5b]">{user.split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase()}</span>
                <div className="min-w-0">
                  <p className="break-words text-xl font-bold">{user}</p>
                  <div className="mt-1"><Badge tone="rose" icon="shield">{role}</Badge></div>
                </div>
              </div>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="min-w-0 rounded-lg border border-edge p-3"><dt className="text-muted">Display name</dt><dd className="mt-1 break-words font-semibold">{user}</dd></div>
                <div className="min-w-0 rounded-lg border border-edge p-3"><dt className="text-muted">Account email</dt><dd className="mt-1 [overflow-wrap:anywhere] font-semibold">{profile?.email||'No email assigned'}</dd></div>
                <div className="rounded-lg border border-edge p-3"><dt className="text-muted">Assigned role</dt><dd className="mt-1 font-semibold">{role}</dd></div>
                <div className="rounded-lg border border-edge p-3"><dt className="text-muted">Workspace</dt><dd className="mt-1 font-semibold">Veloura</dd></div>
              </dl>
              <p className="mt-4 text-muted">This is a demo profile. Use the account menu to switch demo roles.</p>
            </Panel>
          </div>}
          {page==='Inventory'&&<><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">{search('Search batches…')}{catFilter}<Select label="Expiry status" options={['All statuses','Critical','Expiring soon','Healthy','Expired']} value={status} onChange={setStatus}/>{dateControls}</div><p className="text-muted">Dates filter by expiry. <b className="text-ink">{batches.length}</b> total batches.</p><Table columns={['Batch Number','Product','Manufacture Date','Expiry Date','Days Remaining','Qty on Hand','Expiry Status','Actions']} rows={batches.filter(b=>matches(b.id,product(b.sku)?.name||b.sku)&&(category==='All categories'||category===product(b.sku)?.category)&&(status==='All statuses'||status===expiry(days(b.expires))[0])&&inDates(b.expires)).map(b=>{const [text,tone]=expiry(days(b.expires));return [<b>{b.id}</b>,product(b.sku)?.name||b.sku,dateLabel(b.made),dateLabel(b.expires),days(b.expires),b.qty,<Badge tone={tone} icon={tone==='green'?'check':tone==='dark'?'close':'clock'}>{text}</Badge>,<button className={link} onClick={()=>open('batch',b.id)}>Details <Icon name="right" size={14}/></button>]})}/></>}
          {page==='Stock Transactions'&&<><Panel title="Record a movement" note={`${user} · ${timeNow()}`}><form onSubmit={handleMove} className="grid gap-4 sm:grid-cols-2"><Field label="Product"><Select value={moveSku} onChange={v=>{setMoveSku(v);setMoveBatch('')}} options={ [['','Select product'],...products.map(p=>[p.sku,p.name] as [string,string])]}/></Field><Field label="Batch"><Select value={moveBatch} onChange={setMoveBatch} options={[['','Select batch'],...batches.filter(b=>b.sku===moveSku).map(b=>[b.id,`${b.id} · ${b.qty} on hand`] as [string,string])]}/></Field><Field label="Movement type"><Select value={moveType} onChange={setMoveType} options={['Stock-in','Sale','Return','Damage','Disposal','Adjustment']}/></Field><Field label={moveType==='Adjustment'?'Quantity change (+ / −)':'Quantity'}><input className={field} type="number" value={qty} onChange={e=>setQty(e.target.value)} required/></Field>{error&&modal===null&&<p role="alert" className="font-semibold text-[#9c2b41] sm:col-span-2">{error}</p>}<div className="sm:col-span-2"><Button kind="primary" type="submit" icon="check">Record transaction</Button></div></form></Panel><h2 className="text-lg font-bold">Transaction history</h2>{txTable(tx)}</>}
          {page==='Alerts'&&<><div aria-label="Alert filters" className="flex flex-wrap gap-2">{['All','Low Stock','30 days','60 days','90 days'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)} className={`min-h-11 rounded-lg border px-4 font-semibold ${tab===t?'border-[#e4a8bc] bg-blush text-[#8c2c4c]':'border-edge bg-white hover:bg-blush'}`}>{t==='All'||t==='Low Stock'?t:`Expiry · ${t}`}</button>)}</div><div className="grid gap-2">{alerts.filter(a=>tab==='All'||(tab==='Low Stock'?a.type===tab:a.type==='Expiry'&&a.days<=parseInt(tab))).map(a=><div className={`${card} flex flex-wrap items-center gap-3 p-3 ${!read.includes(a.id)?'border-l-4 border-l-[#c65b7e]':''}`} key={a.id}><Tile icon={a.type==='Expiry'?'clock':'warning'} tone={a.tone}/><div className="min-w-[155px] flex-1"><div className="flex flex-wrap items-center gap-2"><b>{a.name}</b><Badge tone={a.tone}>{a.type}</Badge>{!read.includes(a.id)&&<Badge tone="rose">Unread</Badge>}</div><p className="mt-1 text-muted">{a.batch} · {a.detail} · {dateLabel(dateAt(0))}</p></div>{canOrder&&a.type==='Low Stock'&&<Button onClick={()=>startPO(a.sku)} icon="plus">Create PO</Button>}<button className={link} onClick={()=>setRead(r=>r.includes(a.id)?r.filter(x=>x!==a.id):[...r,a.id])}>{read.includes(a.id)?'Mark unread':'Mark read'}</button></div>)}{!alerts.some(a=>tab==='All'||(tab==='Low Stock'?a.type===tab:a.type==='Expiry'&&a.days<=parseInt(tab)))&&<p className={`${card} p-6 text-muted`}>No alerts in this view.</p>}</div></>}
          {page==='Suppliers'&&<><div className="max-w-sm">{search('Search suppliers…')}</div><Table columns={['Company','Contact Person','Address','Lead Time (days)','Payment Terms','Minimum Order Qty','Actions']} rows={suppliers.filter(s=>matches(s.name,s.contact,s.address)).map(s=>[<b>{s.name}</b>,s.contact,s.address,s.lead,s.terms,s.minimum,<button className={link} onClick={()=>open('supplier',String(s.id))}>Profile <Icon name="right" size={14}/></button>])}/></>}
          {page==='Purchase Orders'&&<><div className="grid gap-3 sm:grid-cols-[minmax(200px,360px)_210px]">{search('Search orders…')}<Select label="Purchase order status" options={['All statuses',...Object.keys(poTone)]} value={status} onChange={setStatus}/></div><Table columns={['PO Number','Supplier','Expected Delivery','Total','Status','Actions']} rows={orders.filter(o=>matches(o.id,supplier(o.supplier))&&(status==='All statuses'||status===o.status)).map(o=>[<b>{o.id}</b>,supplier(o.supplier),dateLabel(o.date),cost(total(o)),poBadge(o.status),<button className={link} onClick={()=>open('po',o.id)}>Open <Icon name="right" size={14}/></button>])}/></>}
          {page==='Reports & Analytics'&&(()=>{
            const inRange=(s:string)=>inDates(s)
            const inventoryRows=batches.filter(b=>inRange(b.expires)&&(report!=='Low-Stock Items'||low.some(p=>p.sku===b.sku))).map(b=>[product(b.sku)?.name||b.sku,b.id,b.qty,dateLabel(b.expires)])
            const monthlyDate=new Date(`${(to||dateAt(0)).slice(0,7)}-01T12:00:00`).toLocaleDateString('en-US',{month:'long',year:'numeric'})
            const txn=tx.filter(t=>{const d=new Date(t.time.includes(',')&&/\d{4}/.test(t.time)?t.time:`${t.time.split(',')[0]}, ${today.getFullYear()}`);return !Number.isNaN(d.getTime())&&inRange(iso(d))})
            const results:Record<string,[string[],(string|number)[][]]>={
              'Current Inventory Status':[['Product','Batch','Qty','Expiry'],inventoryRows],
              'Low-Stock Items':[['Product','Batch','Qty','Expiry'],inventoryRows],
              'Fast-Moving':[['Product','Units sold'],salesRanks.map(v=>[v.name,v.n])],
              'Slow-Moving':[['Product','Units sold'],[...salesRanks].reverse().map(v=>[v.name,v.n])],
              'Pending POs':[['Order','Supplier','Status'],pending.filter(o=>inRange(o.date)).map(o=>[o.id,supplier(o.supplier),o.status])],
              'Supplier Performance':[['Supplier','Lead time','Fulfillment'],suppliers.map(s=>[s.name,s.lead,`${s.rate}%`])],
              'Sales Trend':[['Period','Revenue'],historyUnits.filter((_,i)=>inRange(dateAt((i-11)*15))).map(v=>['Sample period',money(v*100)])],
              'Demand Forecast':[['Period','Projected units'],[[dateLabel(dateAt(30)),488+latestDelta],[dateLabel(dateAt(60)),517+latestDelta]].filter((_,i)=>inRange(dateAt((i+1)*30)))],
              'Inventory Transactions':[['Time','User','Batch','Type','Quantity'],txn.map(t=>[t.time,t.user,t.batch,t.type,t.qty])],
              'Supply Chain Performance':[['Metric','Value'],[['Availability',`${availability}%`],['Open orders',pending.length],['Stockouts',stockouts]]],
            }
            const [cols,rows]=results[report]
            return <><div className="no-print grid gap-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_auto_auto]"><Select label="Report type" options={reportNames} value={report} onChange={setReport}/>{dateControls}<Button icon="download" onClick={()=>download('veloura-report.csv',[cols,...rows].map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n'),'text/csv')}>Export CSV</Button><Button icon="download" onClick={()=>window.print()}>Print / PDF</Button></div><Panel title={report} note={`${monthlyDate} · Monthly summary`}><p className="font-semibold">{rows.length} records</p></Panel><Table columns={cols} rows={rows}/></>
          })()}
          {page==='User Management'&&<><div className="max-w-sm">{search('Search users…')}</div><Table columns={['Name','Email','Role','Actions']} rows={users.filter(u=>matches(u.name,u.email,u.role)).map(u=>[<b>{u.name}</b>,u.email,<Badge tone="rose">{u.role}</Badge>,<button className={link} onClick={()=>open('editUser',String(u.id))}>Edit</button>])}/></>}
          {page==='Audit Log'&&<Table columns={['User','Action','Timestamp']} rows={audit.map(a=>[a.user,a.action,a.time])}/>}
          {page==='Database Backup'&&<Panel title="Download workspace snapshot" note="This prototype has no server or connected database. The snapshot contains the records currently loaded in this session."><Button icon="download" kind="primary" onClick={()=>{download(`veloura-${dateAt(0)}.json`,JSON.stringify({products,batches,suppliers,orders,tx,users,audit},null,2),'application/json');record('Demo workspace snapshot downloaded')}}>Download JSON backup</Button></Panel>}
          {page==='Design System'&&<div className="grid gap-4 lg:grid-cols-2"><Panel title="Color & typography" note="Inter · 8 px spacing grid · 12 px cards"><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[['Paper','#FBF8F6'],['Rose','#D9718C'],['Plum','#2E1F2B'],['Action','#AA385B']].map(([name,c])=><div key={c} className="rounded-lg border border-edge p-2"><div className="mb-2 h-12 rounded-md border border-edge" style={{background:c}}/><b>{name}</b><p className="text-muted">{c}</p></div>)}</div></Panel><Panel title="Buttons & status variants" note="Hover, focus, active, and disabled controls"><div className="flex flex-wrap gap-2"><Button kind="primary" onClick={()=>showToast('Primary action confirmed')}>Primary</Button><Button onClick={()=>open('demo')}>Open dialog</Button><Button disabled>Disabled</Button></div><div className="mt-4 flex flex-wrap gap-2">{[['Critical','red'],['Low stock','amber'],['Healthy','green'],['Sent','blue'],['Expired','dark']].map(([v,t])=><Badge key={v} tone={t}>{v}</Badge>)}</div></Panel><Panel title="Form controls & empty states"><div className="mb-4 grid gap-3 sm:grid-cols-2"><Field label="Search">{search('Search example…')}</Field><Field label="Category">{catFilter}</Field><Field label="Expected date"><input type="date" className={field}/></Field></div><Table columns={['Product','Status']} rows={[]}/></Panel><Panel title="Loading skeleton" note="Preview component only; demo screens use preloaded data."><Button onClick={()=>{setShowSkeleton(true);window.clearTimeout(skRef.current);skRef.current=window.setTimeout(()=>setShowSkeleton(false),1800)}}>Preview loading state</Button>{showSkeleton?<div className="mt-4 grid gap-3 motion-safe:animate-pulse" role="status" aria-label="Loading"><div className="h-5 w-2/3 rounded bg-blush"/><div className="h-5 w-full rounded bg-blush"/><div className="h-5 w-1/2 rounded bg-blush"/></div>:<p className="mt-4 text-muted">Ready</p>}</Panel></div>}
        </>}
      </main>
    </div>
    {toast&&<div role="status" className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100%-32px)] items-center gap-3 rounded-xl border border-[#bbd8c7] bg-white p-3 font-semibold shadow-xl"><Tile icon="check" tone="green"/>{toast}<button aria-label="Dismiss notification" className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-blush" onClick={()=>setToast('')}><Icon name="close" size={16}/></button></div>}
    {modal&&renderModal()}
  </div>

  function renderModal(){
    if(!modal)return null
    const {kind,id}=modal
    const fail=(text:string)=><p role="alert" className="rounded-lg bg-[#fdebed] p-3 font-semibold text-[#9c2b41]">{text}</p>
    const actions=(label:string)=><div className="flex flex-wrap justify-end gap-2"><Button onClick={close}>Cancel</Button><Button type="submit" kind="primary" icon="check">{label}</Button></div>
    if(kind==='demo')return <Modal title="Example dialog" close={close}><p className="mb-4 text-muted">Dialogs keep keyboard focus inside and close with Escape.</p><Button kind="primary" onClick={()=>{close();showToast('Dialog confirmed')}}>Confirm</Button></Modal>
    if(kind==='product'){
      const p=product(id||'');if(!p)return null
      return <Modal title={p.name} close={close}><div className="mb-4 grid gap-3 sm:grid-cols-2">{Object.entries({'SKU':p.sku,'Brand':p.brand,'Category':p.category,'Variant':p.variant,'Unit Price':cost(p.price),'Reorder Level':p.reorder,'Storage Condition':p.storage,'Available Stock':stock(p.sku)}).map(([k,v])=><div key={k} className="rounded-lg bg-[#fcf7fa] p-3"><p className="text-muted">{k}</p><b>{v}</b></div>)}</div><div className="flex justify-end gap-2"><Button kind="danger" onClick={()=>open('deleteProduct',id)}>Delete</Button><Button kind="primary" onClick={()=>open('editProduct',id)}>Edit product</Button></div></Modal>
    }
    if(kind==='editProduct'){
      const p=product(id||'')
      return <Modal title={p?'Edit Product':'Add Product'} close={close}><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const val=(k:string)=>String(f.get(k)||'').trim();const sku=val('sku').toUpperCase();if(!sku||!val('name')||!val('brand')||!val('variant')||!val('storage')){setError('Complete all required fields.');return}if(products.some(x=>x.sku===sku&&x.sku!==p?.sku)){setError('This SKU already exists. Enter a unique SKU.');return}const item={sku,name:val('name'),brand:val('brand'),category:val('category'),variant:val('variant'),price:Number(f.get('price')),reorder:Number(f.get('reorder')),storage:val('storage')};setProducts(ps=>p?ps.map(x=>x.sku===p.sku?item:x):[...ps,item]);if(p&&sku!==p.sku){setBatches(bs=>bs.map(b=>b.sku===p.sku?{...b,sku}:b));setOrders(os=>os.map(o=>({...o,lines:o.lines.map(l=>l.sku===p.sku?{...l,sku}:l)})))}close();record(p?'Product updated':'Product added')}}><div className="grid gap-3 sm:grid-cols-2">{[['sku','SKU',p?.sku],['name','Product name',p?.name],['brand','Brand',p?.brand],['variant','Variant',p?.variant],['storage','Storage condition',p?.storage]].map(([name,label,value])=><Field label={String(label)} key={name}><input className={field} name={String(name)} defaultValue={value} required/></Field>)}<Field label="Category"><select name="category" defaultValue={p?.category} className={field}>{categories.map(c=><option key={c}>{c}</option>)}</select></Field><Field label="Unit price"><input className={field} name="price" type="number" min="0" step=".01" defaultValue={p?.price} required/></Field><Field label="Reorder level"><input className={field} name="reorder" type="number" min="0" defaultValue={p?.reorder} required/></Field></div>{error&&fail(error)}{actions('Save product')}</form></Modal>
    }
    if(kind==='deleteProduct'||kind==='disposal'){
      const disposal=kind==='disposal'
      return <Modal title={disposal?'Confirm disposal':'Delete product?'} close={close}><p className="mb-4 text-muted">{disposal?`Remove ${qty} units from ${moveBatch}? This records a disposal in the transaction history.`:`Delete ${product(id||'')?.name}? Products referenced by batches or purchase orders cannot be deleted.`}</p>{error&&fail(error)}<div className="mt-4 flex justify-end gap-2"><Button onClick={close}>Cancel</Button><Button kind="danger" onClick={()=>{if(disposal){saveMovement();return}if(batches.some(b=>b.sku===id)||orders.some(o=>o.lines.some(l=>l.sku===id))){setError('This product is linked to existing records and cannot be deleted.');return}setProducts(ps=>ps.filter(p=>p.sku!==id));close();record('Product deleted')}}>{disposal?'Confirm disposal':'Delete product'}</Button></div></Modal>
    }
    if(kind==='batch'){
      const b=batches.find(x=>x.id===id);if(!b)return null
      const [text,tone]=expiry(days(b.expires))
      return <Modal title={`Batch ${b.id}`} close={close}><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><b>{product(b.sku)?.name}</b><Badge tone={tone}>{text}</Badge></div><div className="mb-4 grid gap-3 rounded-lg bg-[#fcf7fa] p-3 sm:grid-cols-3"><div>Manufactured<br/><b>{dateLabel(b.made)}</b></div><div>Expires<br/><b>{dateLabel(b.expires)}</b></div><div>On hand<br/><b>{b.qty} units</b></div></div><h3 className="mb-2 font-bold">Transaction history</h3>{txTable(tx.filter(t=>t.batch===b.id))}<div className="mt-4 flex flex-wrap justify-end gap-2"><Button onClick={()=>open('count',b.id)}>Physical count</Button><Button kind="primary" icon="transfer" onClick={()=>startMove(b)}>Record movement</Button></div></Modal>
    }
    if(kind==='count'){
      const b=batches.find(x=>x.id===id);if(!b)return null
      return <Modal title={`Physical count · ${b.id}`} close={close}><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const n=Number(new FormData(e.currentTarget).get('count'));if(n!==b.qty){setBatches(bs=>bs.map(x=>x.id===id?{...x,qty:n}:x));setTx(t=>[{batch:b.id,type:'Adjustment',qty:n-b.qty,time:timeNow(),user},...t])}close();record(`Physical count recorded for ${b.id}`)}}><p className="text-muted">System stock: {b.qty} units. A difference will be recorded as an adjustment.</p><Field label="Counted units"><input className={field} type="number" name="count" min="0" required/></Field>{actions('Save count')}</form></Modal>
    }
    if(kind==='supplier'){
      const s=suppliers.find(x=>String(x.id)===id);if(!s)return null
      return <Modal title={s.name} close={close}><div className="mb-4 grid gap-3 sm:grid-cols-2"><div><b>{s.contact}</b><p className="text-muted">{s.address}</p><p className="mt-1 text-muted">{s.terms} · {s.minimum} unit minimum</p></div><div className="rounded-lg bg-blush p-3"><b>{s.lead} days average lead time</b><p className="mt-1 text-muted">{s.rate}% fulfillment</p></div></div><h3 className="mb-2 font-bold">Delivery history</h3><Table columns={['Order','Date','Status']} rows={orders.filter(o=>o.supplier===s.id&&['Delivered','Closed'].includes(o.status)).map(o=>[o.id,dateLabel(o.received||o.date),poBadge(o.status)])}/><div className="mt-4 text-right"><Button kind="primary" onClick={()=>open('editSupplier',id)}>Edit Supplier</Button></div></Modal>
    }
    if(kind==='editSupplier'){
      const s=suppliers.find(x=>String(x.id)===id)
      return <Modal title={s?'Edit Supplier':'Add Supplier'} close={close}><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const val=(k:string)=>String(f.get(k)||'').trim();if(['name','contact','address','terms'].some(k=>!val(k))){setError('Complete all required fields.');return}const next={id:s?.id||Date.now(),name:val('name'),contact:val('contact'),address:val('address'),terms:val('terms'),lead:Number(f.get('lead')),minimum:Number(f.get('minimum')),rate:s?.rate||0};setSuppliers(ss=>s?ss.map(x=>x.id===s.id?next:x):[...ss,next]);close();record(s?'Supplier updated':'Supplier added')}}><div className="grid gap-3 sm:grid-cols-2">{[['name','Company',s?.name],['contact','Contact person',s?.contact],['address','Address',s?.address],['terms','Payment terms',s?.terms]].map(([name,label,value])=><Field label={String(label)} key={name}><input name={String(name)} className={field} defaultValue={value} required/></Field>)}<Field label="Lead time (days)"><input name="lead" className={field} type="number" defaultValue={s?.lead} min="0" required/></Field><Field label="Minimum order quantity"><input name="minimum" className={field} type="number" defaultValue={s?.minimum} min="1" required/></Field></div>{error&&fail(error)}{actions('Save supplier')}</form></Modal>
    }
    if(kind==='newPO'){
      const updateLine=(i:number,l:Partial<Line>)=>setLines(ls=>ls.map((x,j)=>i===j?{...x,...l}:x))
      const defaultSupplier=product(id||'')?.brand
      function saveOrder(e:FormEvent<HTMLFormElement>){
        e.preventDefault()
        const f=new FormData(e.currentTarget,(e.nativeEvent as SubmitEvent).submitter)
        if(!lines.length||lines.some(l=>!product(l.sku)||l.qty<1||l.cost<0)){setError('Add at least one valid order line.');return}
        const number=Math.max(18,...orders.map(o=>Number(o.id.split('-').at(-1))))+1
        const order={id:`PO-${today.getFullYear()}-${String(number).padStart(3,'0')}`,supplier:Number(f.get('supplier')),status:f.get('submit')==='draft'?'Draft':'Awaiting Approval',lines,date:String(f.get('date')),created:user}
        setOrders(os=>[order,...os]);go('Purchase Orders');open('po',order.id)
        record(`${order.id} ${order.status==='Draft'?'saved as draft':'submitted for approval'}`)
      }
      return <Modal title="Create Purchase Order" close={close}>
        <form className="grid gap-4" onSubmit={saveOrder}>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Supplier"><select className={field} name="supplier" required defaultValue={suppliers.find(s=>defaultSupplier&&s.name.startsWith(defaultSupplier))?.id||suppliers[0]?.id}>{suppliers.map(s=><option value={s.id} key={s.id}>{s.name}</option>)}</select></Field>
            <Field label="Expected delivery date"><input className={field} name="date" type="date" defaultValue={dateAt(7)} min={dateAt(0)} required/></Field>
          </div>
          <div className="grid gap-3">{lines.map((l,i)=><div className="grid grid-cols-2 gap-2 rounded-lg border border-edge p-3 sm:grid-cols-[1.6fr_.6fr_.7fr_auto] sm:items-end" key={i}>
            <div className="col-span-2 sm:col-span-1"><Field label={`Product ${i+1}`}><Select value={l.sku} onChange={sku=>updateLine(i,{sku,cost:Math.round((product(sku)?.price||0)*.65)})} options={products.map(p=>[p.sku,p.name])}/></Field></div>
            <Field label="Ordered qty"><input className={field} type="number" min="1" value={l.qty||''} onChange={e=>updateLine(i,{qty:Number(e.target.value)})} required/></Field>
            <Field label="Unit cost (₱)"><input className={field} type="number" min="0" step=".01" value={l.cost} onChange={e=>updateLine(i,{cost:Number(e.target.value)})} required/></Field>
            <button type="button" aria-label={`Remove item ${i+1}`} className="grid size-11 place-items-center rounded-lg hover:bg-blush" onClick={()=>setLines(ls=>ls.filter((_,j)=>j!==i))}><Icon name="close" size={17}/></button>
          </div>)}</div>
          <div className="flex flex-wrap items-center justify-between gap-2"><Button icon="plus" disabled={!products.length} onClick={()=>setLines(ls=>[...ls,{sku:products[0].sku,qty:1,cost:Math.round(products[0].price*.65)}])}>Add line item</Button><b className="text-lg">Total {cost(lines.reduce((n,l)=>n+l.qty*l.cost,0))}</b></div>
          {error&&fail(error)}
          <div className="flex flex-wrap justify-end gap-2"><Button onClick={close}>Cancel</Button><button type="submit" name="submit" value="draft" className="min-h-11 rounded-lg border border-edge px-4 font-semibold hover:bg-blush active:bg-[#f4dce5]">Save draft</button><Button type="submit" kind="primary">Submit for approval</Button></div>
        </form>
      </Modal>
    }
    if(kind==='po'&&selectedOrder){
      const o=selectedOrder
      const stages=['Draft','Sent','Delivered','Closed']
      const stage=Math.max(0,stages.indexOf(o.status))
      const update=(s:string)=>{setOrders(os=>os.map(x=>x.id===o.id?{...x,status:s}:x));record(`${o.id} · ${s}`)}
      return <Modal title={o.id} close={close}><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><b>{supplier(o.supplier)}</b><p className="text-muted">Expected {dateLabel(o.date)}</p></div>{poBadge(o.status)}</div><ol className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Purchase order timeline">{stages.map((s,i)=><li key={s} className={`rounded-lg border p-2 font-semibold ${i<=stage?'border-[#ecc3d1] bg-blush text-[#8c2c4c]':'border-edge text-muted'}`} aria-current={o.status===s?'step':undefined}>{i<stage?'✓ ':`${i+1}. `}{s}</li>)}</ol><div className="mb-4 grid gap-2 rounded-lg bg-[#fcf7fa] p-3 sm:grid-cols-2"><p>Created by <b>{o.created}</b></p><p>Approved by <b>{o.approved||'—'}</b></p>{o.comment&&<p className="sm:col-span-2">Approval comment: {o.comment}</p>}</div><Table columns={['Product','Ordered','Unit Cost','Line Total']} rows={o.lines.map(l=>[product(l.sku)?.name||l.sku,l.qty,cost(l.cost),cost(l.cost*l.qty)])}/><p className="my-4 text-right text-lg font-bold">Total {cost(total(o))}</p><div className="flex flex-wrap justify-end gap-2"><Button icon="download" onClick={()=>window.print()}>Print PO</Button>{o.status==='Draft'&&canOrder&&<Button kind="primary" onClick={()=>update('Awaiting Approval')}>Submit for approval</Button>}{o.status==='Awaiting Approval'&&manager&&<Button kind="primary" onClick={()=>open('approval',o.id)}>Review approval</Button>}{o.status==='Sent'&&canReceive&&<Button kind="primary" icon="box" onClick={()=>{setReceive(Object.fromEntries(o.lines.map((l,i)=>[i,String(l.qty)])));open('receive',o.id)}}>Receive delivery</Button>}{o.status==='Delivered'&&canOrder&&<Button kind="primary" onClick={()=>update('Closed')}>Close order</Button>}</div></Modal>
    }
    if(kind==='approval'&&selectedOrder){
      const o=selectedOrder
      return <Modal title={`Review ${o.id}`} close={close}><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget,(e.nativeEvent as SubmitEvent).submitter);const comment=String(f.get('comment')).trim();const reject=f.get('decision')==='reject';if(reject&&!comment){setError('Add a comment before rejecting this order.');return}setOrders(os=>os.map(x=>x.id===o.id?{...x,status:reject?'Rejected':'Sent',approved:reject?undefined:user,comment}:x));open('po',o.id);record(reject?`${o.id} rejected`:`${o.id} approved and marked sent`)}}><p className="text-muted">{supplier(o.supplier)} · {cost(total(o))}. Approval moves the order to Sent in this prototype.</p><Field label="Approval comment"><textarea className={field} name="comment" rows={3} placeholder="Add a note for procurement"/></Field>{error&&fail(error)}<div className="flex flex-wrap justify-end gap-2"><Button onClick={()=>open('po',o.id)}>Back</Button><button type="submit" name="decision" value="reject" className="min-h-11 rounded-lg border border-[#f3c9cd] bg-[#fff1f1] px-4 font-semibold text-[#9b263b] hover:bg-[#ffe3e6]">Reject</button><Button type="submit" kind="primary" icon="check">Approve</Button></div></form></Modal>
    }
    if(kind==='receive'&&selectedOrder){
      const o=selectedOrder
      return <Modal title={`Receive delivery · ${o.id}`} close={close}><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const incoming=o.lines.map((l,i)=>({id:String(f.get(`batch${i}`)).trim().toUpperCase(),sku:l.sku,made:String(f.get(`made${i}`)),expires:String(f.get(`expires${i}`)),qty:Number(receive[i])})).filter(b=>b.qty>0);if(!incoming.length){setError('Enter at least one received unit.');return}if(incoming.some(b=>!b.id||b.expires<=b.made||b.expires<dateAt(0))){setError('Enter a batch number and a valid, non-expired date range for each received line.');return}if(new Set(incoming.map(b=>b.id)).size!==incoming.length||incoming.some(b=>batches.some(x=>x.id===b.id))){setError('Each receiving batch number must be unique.');return}if(o.lines.some((l,i)=>Number(receive[i])!==l.qty)&&!f.get('discrepancy')){setError('Acknowledge the quantity discrepancy before receiving.');return}setBatches(bs=>[...incoming,...bs]);setTx(t=>[...incoming.map(b=>({batch:b.id,type:'Stock-in',qty:b.qty,user,time:timeNow()})),...t]);setOrders(os=>os.map(x=>x.id===o.id?{...x,status:'Delivered',received:dateAt(0)}:x));open('po',o.id);record(`${o.id} delivery recorded`)}}>{o.lines.map((l,i)=><div key={i} className="grid gap-3 rounded-lg border border-edge p-3"><div className="flex flex-wrap justify-between gap-2"><b>{product(l.sku)?.name||l.sku}</b><Badge tone={Number(receive[i])===l.qty?'green':'amber'}>{Number(receive[i])===l.qty?'Quantity matches':`Discrepancy: ${Number(receive[i])-l.qty}`}</Badge></div><div className="grid gap-3 sm:grid-cols-2"><Field label={`Received quantity (ordered ${l.qty})`}><input className={field} type="number" min="0" value={receive[i]??''} onChange={e=>setReceive(r=>({...r,[i]:e.target.value}))} required/></Field><Field label="Batch number"><input className={field} name={`batch${i}`} required={Number(receive[i])>0}/></Field><Field label="Manufacture date"><input className={field} type="date" name={`made${i}`} max={dateAt(0)} required={Number(receive[i])>0}/></Field><Field label="Expiry date"><input className={field} type="date" name={`expires${i}`} min={dateAt(0)} required={Number(receive[i])>0}/></Field></div></div>)}{o.lines.some((l,i)=>Number(receive[i])!==l.qty)&&<label className="flex min-h-11 items-center gap-2 rounded-lg bg-[#fff2d9] p-3"><input type="checkbox" name="discrepancy" required/> Record delivery with quantity discrepancies</label>}{error&&fail(error)}{actions('Confirm receiving')}</form></Modal>
    }
    if(kind==='editUser'){
      const u=users.find(x=>String(x.id)===id)
      return <Modal title={u?'Edit User':'Add User'} close={close}><form className="grid gap-4" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const name=String(f.get('name')).trim(),email=String(f.get('email')).trim().toLowerCase();if(!name){setError('Enter a display name.');return}if(users.some(x=>x.email===email&&x.id!==u?.id)){setError('This email is already assigned to a user.');return}const next={id:u?.id||Date.now(),name,email,role:f.get('role') as Role};setUsers(us=>u?us.map(x=>x.id===u.id?next:x):[...us,next]);close();record(u?'Demo user updated':'Demo user added')}}><Field label="Display name"><input className={field} name="name" defaultValue={u?.name} required/></Field><Field label="Email"><input className={field} name="email" type="email" defaultValue={u?.email} required/></Field><Field label="Assigned role"><select className={field} name="role" defaultValue={u?.role}>{roles.map(r=><option key={r}>{r}</option>)}</select></Field>{error&&fail(error)}{actions('Save user')}</form></Modal>
    }
    return null
  }
}
