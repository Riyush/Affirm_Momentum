import React, {useEffect, useState, useRef} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'

const money = (n:number) => '$' + n.toLocaleString('en-US')
const goals = ['Emergency fund','Vacation','Next purchase','Home projects','Education','Something else']
const paths = {
  check:'M5 12l5 5L20 7',
  replay:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  back:'M20 12H4m7-7-7 7 7 7',
  shield:'M12 2 3 6v6q1 7 9 10 8-3 9-10V6z M8 12l3 3 5-6',
  plane:'M3 14l7-4V4q2-5 4 0v6l7 4v2l-7-2v5l2 2v1l-4-1-4 1v-1l2-2v-5l-7 2z',
  bag:'M4 8h16l1 13H3z M8 10V6a4 4 0 0 1 8 0v4',
  house:'M2 11 12 2l10 9 M5 9v12h14V9 M10 21v-7h4v7',
  book:'M2 5q6-2 10 1 4-3 10-1v15q-6-2-10 0-4-2-10 0z M12 6v14',
  star:'m12 2 2.5 7L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-3z',
  laptop:'M4 16V5h16v11 M2 17h20l-2 3H4z',
  calendar:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16',
  lock:'M6 10h12v11H6z M8 10V6a4 4 0 0 1 8 0v4 M12 14v3'
}
function Icon({name}:{name:keyof typeof paths}){
 return <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]}/></svg>
}
function Landscape(){
 return <svg className="land" viewBox="0 0 500 390" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <linearGradient id="near" x2=".2" y2="1"><stop stopColor="#895bfa"/><stop offset="1" stopColor="#4022a6"/></linearGradient>
  <linearGradient id="sun" x2="0" y2="1"><stop stopColor="#fffcdc"/><stop offset="1" stopColor="#ffc787"/></linearGradient>
  <linearGradient id="hill" x2=".8" y2=".7"><stop stopColor="#c1a0fb"/><stop offset="1" stopColor="#784ddf"/></linearGradient>
 </defs>
 <circle className="sun" cx="322" cy="174" r="85" fill="url(#sun)"/>
 <g fill="#fff" opacity=".7"><path d="M10 118h135q-2-15-26-14c-10-39-55-35-63-8q-34-3-46 22"/><path d="M372 87h140q-5-16-37-15c-6-33-57-27-60 0q-32-2-43 15"/></g>
 <g stroke="#60479d" fill="none" strokeWidth="2.4" strokeLinecap="round"><path d="M191 92q6-2 12 5 3-9 11-10M218 70q4-1 8 3 3-6 8-7M238 104q5 0 9 5 3-6 9-7"/></g>
 <path fill="#d6b7f7" d="M0 152Q85 148 162 191T320 185T500 138V390H0Z"/>
 <path fill="url(#hill)" d="M0 231Q104 136 226 222T500 164V390H0Z"/>
 <path fill="#7451d6" d="M0 281C220 320 265 115 500 180V390H0Z"/>
 <path fill="#9a78ed" d="M0 192C140 212 120 310 500 308V390H0Z"/>
 <path fill="url(#near)" d="M0 292Q102 317 211 270T500 218V390H0Z"/>
 <path fill="#4224a3" d="M0 333Q139 311 246 351T500 300V390H0Z"/>
 <path d="M75 390C72 326 374 330 299 282C242 245 212 245 278 214Q324 194 394 166Q336 194 291 217C243 245 276 242 336 277C438 342 188 343 190 390" fill="#f4d7fb"/>
 <path className="trail" d="M131 393C136 340 406 337 318 280C257 241 224 249 286 216Q340 191 394 166" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 12"/>
 <g className="flag"><path d="M394 166V92" stroke="#31216f" strokeWidth="4" strokeLinecap="round"/><path d="M396 94q14-7 30 0t29 0l-5 30q-11 6-27 0t-27 1" fill="#ff795a"/><path stroke="white" strokeWidth="3.5" fill="none" d="m414 108 6 6 13-12"/></g>
 {[ [31,285,1],[65,298,.62],[475,226,.8],[449,230,.48],[384,378,.75],[412,390,1.1] ].map(([x,y,s],i)=><path key={i} transform={'translate('+x+' '+y+') scale('+s+')'} fill={i<4?'#5335b0':'#311981'} d="M-3 0v-14h-18l12-22h-9l12-22h-7L0-86l13 28H6l12 22H9l12 22H3V0Z"/>)}
 </svg>
}
function Amount({value}:{value:number}){
 const previous=useRef(0)
 const [shown,show]=useState(value)
 useEffect(()=>{
  const from=previous.current
  const start=performance.now()
  let frame=0
  function update(now:number){
   const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-start)/550)
   previous.current=Math.round(from+(value-from)*(1-(1-t)**3))
   show(previous.current)
   if(t<1)frame=requestAnimationFrame(update)
  }
  frame=requestAnimationFrame(update)
  return ()=>cancelAnimationFrame(frame)
 },[value])
 return <>{money(shown)}</>
}
function Confetti(){
 return <div className="confetti" aria-hidden="true">{Array.from({length:90},(_,i)=><i key={i} style={{left:(i*47%101)+'%',background:['#6d45ff','#f7bd31','#ff786d','#18cfa1','#7cb7ff'][i%5],animationDelay:i%13*.08+'s',animationDuration:2+i%8*.17+'s'}}/>)}</div>
}
const icons=['shield','plane','bag','house','book','star'] as const
function PayoffNotification({onOpen}:{onOpen:()=>void}){
 const [phase,setPhase]=useState<'waiting'|'moving'|'hover'|'pressed'|'opening'>('waiting')
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const next={
   waiting:()=>setPhase(reduced?'pressed':'moving'),
   moving:()=>setPhase('hover'),
   hover:()=>setPhase('pressed'),
   pressed:()=>setPhase('opening'),
   opening:onOpen
  }
  const delay={waiting:2000,moving:620,hover:280,pressed:260,opening:reduced?0:340}
  const timer=window.setTimeout(next[phase],delay[phase])
  return ()=>window.clearTimeout(timer)
 },[phase,onOpen])
 return <div className={'lockscreen '+phase}>
  <div className="clock" aria-hidden="true">
   <Icon name="lock"/>
   <span>Friday, January 1</span>
   <strong>9:41</strong>
  </div>
  <button className="notification" onClick={()=>setPhase('pressed')}>
   <span className="app-icon" aria-hidden="true">affirm</span>
   <span className="notice-copy">
    <span className="sender">Affirm <span>now</span></span>
    <strong>Congrats on paying off your loan!</strong>
    <span>We received your final $150 payment. Your MacBook Pro is paid in full.</span>
   </span>
   {phase!=='waiting'&&<span className="demo-pointer" aria-hidden="true">
    <svg viewBox="0 0 32 40"><path d="M2 2L28 22 17 23 23 35 16 38 10 25 2 33Z" fill="#16152a" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/></svg>
   </span>}
  </button>
  <div className="disclaimer">Independent Affirm concept · Simulation only</div>
 </div>
}
function App(){
 const [step,go]=useState(-1)
 const [amount,setAmount]=useState(150)
 const [years,setYears]=useState(1)
 const [goal,choose]=useState(1)
 const [custom,edit]=useState('')
 const [consent,agree]=useState(false)
 const [existing,selectExisting]=useState(false)
 const [target,setTarget]=useState('2500')
 const title=useRef<HTMLHeadingElement>(null)
 const label=goal===5?custom.trim():goals[goal]
 const months=Math.ceil(Number(target)/amount)
 const valid=label.length>0 && /^\d{1,6}$/.test(target) && Number(target)>0
 const complete=step===4
 const first=step===0||step===5
 const period=step===1?years:1
 const total=period*12*amount
 function reset(){
  go(step===5?0:-1);setAmount(150);setYears(1);choose(1);edit('');setTarget('2500');agree(false);selectExisting(false)
 }
 useEffect(()=>{
  title.current?.focus({preventScroll:true})
  window.scrollTo(0,0)
  if(step!==3)agree(false)
 },[step])
 if(step===-1)return <PayoffNotification onOpen={()=>go(0)}/>
 const titles=['What if your next payment went to you?','Keep the momentum going.','What are you saving for?','Review your plan.',existing?'Your plan is ready!':'Your demo account is open!','Enjoy the finish line.']
 return <>
 <header><div className="brand"><span className="symbol"><i/><i/><i/></span>Momentum</div><button className="reset" onClick={reset}><Icon name="replay"/>Restart</button></header>
 <main className={first?'intro':'saving'}>
 <aside>
  <Landscape/>
  <div className="story" key={first?'paid':'save'}>
  <div className="pill"><Icon name={first?'check':'star'}/>{first?'Paid in full':'Savings preview'}</div>
  <div className="big">{first?'$1,800':<Amount value={total}/>}</div>
  <div className="caption">{first?'12 of 12 payments complete':'in '+period+(period===1?' year':' years')+' at '+money(amount)+'/month'}</div>
  </div>
 </aside>
 <section>
 {step>0&&step<4&&<div className="steps"><button onClick={()=>go(step-1)}><Icon name="back"/>Back</button><span>Step {step} of 3</span></div>}
 <article key={step}>
 {step===0&&<div className="eyebrow">You did it, Riyush!</div>}
 {complete&&<div className="done"><Icon name="check"/></div>}
 <h1 ref={title} tabIndex={-1}>{titles[step]}</h1>
 {step===0&&<>
 <p>Your MacBook Pro is paid off. See how your old $150 monthly payment could grow into savings with Affirm Money.</p>
 <div className="receipt"><div className="icon"><Icon name="laptop"/></div><div><b>MacBook Pro</b><small>Final payment received</small></div><div className="right"><b>$0.00</b><small>Remaining</small></div></div>
 <button className="primary" onClick={()=>go(1)}>Explore my savings</button><button className="quiet" onClick={()=>go(5)}>Maybe later</button></>}
 {step===1&&<>
 <p>Choose how much of your former payment you’d like to save each month.</p>
 <div className="line"><label htmlFor="monthly">Monthly deposit</label><strong>{money(amount)}</strong></div>
 <input id="monthly" type="range" min="5" max="150" step="5" value={amount} onChange={e=>setAmount(+e.target.value)} style={{background:'linear-gradient(90deg,#5838df '+(amount-5)/145*100+'%,#e9e7f5 0)'}}/>
 <div className="line muted"><span>$5</span><span>$150</span></div>
 <div className="tabs">{[1,3,5].map(y=><button key={y} aria-pressed={years===y} onClick={()=>setYears(y)}>{y} year{y>1?'s':''}</button>)}</div>
 <div className="projection"><div className="bars">{Array.from({length:12},(_,i)=><i key={i} style={{height:(i+1)/12*(30+70*amount/150)+'%',animationDelay:i*.03+'s'}}/>)}</div><b>{money(total)}</b> in contributions over {12*years} months</div>
 <button className="primary" onClick={()=>go(2)}>Choose a goal</button></>}
 {step===2&&<>
 <div className="goals">{goals.map((name,i)=><button key={i} aria-pressed={goal===i} onClick={()=>choose(i)}><Icon name={icons[i]}/>{name}</button>)}</div>
 {goal===5&&<input className="field" aria-label="Custom goal" placeholder="Name your goal" value={custom} maxLength={32} onChange={e=>edit(e.target.value)}/>}
 <label className="line">Goal amount ($)<input className="field number" inputMode="numeric" value={target} onChange={e=>setTarget(e.target.value.replace(/[^0-9]/g,'').slice(0,6))}/></label>
 <small aria-live="polite">{valid?money(amount)+' a month gets you there in '+months+' deposit'+(months===1?'':'s')+'.':'Enter a goal name and a positive dollar amount.'}</small>
 <button className="primary" disabled={!valid} onClick={()=>go(3)}>Review my plan</button></>}
 {step===3&&<>
 <div className="tabs">{['New account','Existing account'].map((t,i)=><button key={t} aria-pressed={existing===!!i} onClick={()=>{selectExisting(!!i);agree(false)}}>{t}</button>)}</div>
 <div className="summary"><div>Goal<b>{label} · {money(+target)}</b></div><div>Monthly deposit<b>{money(amount)}</b></div><div>First transfer<b>February 1, 2027</b></div><div>After 12 deposits<b>{money(12*amount)}</b></div></div>
 <label className="consent"><input type="checkbox" checked={consent} onChange={e=>agree(e.target.checked)}/>I’d like to simulate monthly transfers to Affirm Money. No real account or transfer will be created.</label>
 <button disabled={!consent} className="primary" onClick={()=>go(4)}>{existing?'Confirm demo plan':'Open demo account'}</button></>}
 {complete&&<>
 <p>Your simulated Affirm Money plan starts February 1. Set up auto deposit to start contributing to your goal!</p>
 <div className="goalcard"><Icon name={icons[goal]}/><b>{label} · {money(+target)}</b><small>First milestone: {money(Math.min(500,+target))} in {Math.ceil(Math.min(500,+target)/amount)} deposits</small></div>
 <button className="primary" onClick={reset}>Replay demo</button></>}
 {step===5&&<><p>Your MacBook Pro is paid off. You’re all set, and no transfers have been scheduled.</p><button className="primary" onClick={reset}>Return to payoff</button></>}
 </article>{complete&&<Confetti/>}
 </section>
 </main>
 <footer><Icon name="lock"/>Independent Affirm concept · Simulation only · Contributions exclude interest</footer>
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
