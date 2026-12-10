import React, {useEffect,useRef,useState} from 'react'
import {Link, navigate, useRoute} from '../router.jsx'
import {useCourse} from '../store.jsx'
import portrait from '../assets/mika-avatar.jpg'
import forest from '../assets/forest.jpg'
import content from './content.json'
import { stages, verdict } from './stages.js'
import { narrationFor } from './narration.js'
import { recordingFor } from './recordings.js'
import './trail.css'

const chapters = content
const blank = (part=0) => ({part,round:0,input:[],history:[],carry:{},locked:false})
const icons=['🎒','📒','🔭','🛶','🪧','🔖','🗄️','🌱','⚙️','🌦️','🧺','🌙']
const release = 'forest-trail-v2.2'
const doneMark = '✓'
const chapterHref = id => '/lesson/'+id
const zoneIcons=['✦','❖','☾']
// Reuse the original forest trail; the new map reads from station 1 down.
const trailStops=[[76,8], [65.1,15.6], [41.6,23.2], [25.1,30.8], [29.4,38.4], [51,46], [71.7,53.6], [74.3,61.2], [56.5,68.8], [33.3,76.4], [24.1,84], [36.5,91.6]]
const trailCurve='M 76.0 92.0 L 75.9 91.2 L 75.5 90.5 L 75.0 89.7 L 74.1 89.0 L 73.1 88.2 L 71.9 87.4 L 70.5 86.7 L 68.8 85.9 L 67.1 85.2 L 65.1 84.4 L 63.0 83.6 L 60.9 82.9 L 58.6 82.1 L 56.2 81.4 L 53.8 80.6 L 51.3 79.8 L 48.9 79.1 L 46.4 78.3 L 44.0 77.6 L 41.6 76.8 L 39.3 76.0 L 37.1 75.3 L 35.0 74.5 L 33.1 73.8 L 31.3 73.0 L 29.6 72.2 L 28.2 71.5 L 27.0 70.7 L 25.9 70.0 L 25.1 69.2 L 24.5 68.4 L 24.1 67.7 L 24.0 66.9 L 24.1 66.2 L 24.4 65.4 L 25.0 64.6 L 25.8 63.9 L 26.8 63.1 L 28.0 62.4 L 29.4 61.6 L 31.0 60.8 L 32.8 60.1 L 34.7 59.3 L 36.8 58.6 L 39.0 57.8 L 41.3 57.0 L 43.6 56.3 L 46.1 55.5 L 48.5 54.8 L 51.0 54.0 L 53.4 53.2 L 55.9 52.5 L 58.2 51.7 L 60.5 51.0 L 62.8 50.2 L 64.8 49.4 L 66.8 48.7 L 68.6 47.9 L 70.2 47.2 L 71.7 46.4 L 73.0 45.6 L 74.0 44.9 L 74.9 44.1 L 75.5 43.4 L 75.8 42.6 L 76.0 41.8 L 75.9 41.1 L 75.6 40.3 L 75.0 39.6 L 74.3 38.8 L 73.3 38.0 L 72.1 37.3 L 70.7 36.5 L 69.1 35.8 L 67.3 35.0 L 65.4 34.2 L 63.3 33.5 L 61.2 32.7 L 58.9 32.0 L 56.5 31.2 L 54.1 30.4 L 51.7 29.7 L 49.2 28.9 L 46.7 28.2 L 44.3 27.4 L 41.9 26.6 L 39.6 25.9 L 37.4 25.1 L 35.3 24.4 L 33.3 23.6 L 31.5 22.8 L 29.9 22.1 L 28.4 21.3 L 27.1 20.6 L 26.1 19.8 L 25.2 19.0 L 24.6 18.3 L 24.2 17.5 L 24.0 16.8 L 24.1 16.0 L 24.4 15.2 L 24.9 14.5 L 25.7 13.7 L 26.6 13.0 L 27.8 12.2 L 29.2 11.4 L 30.8 10.7 L 32.6 9.9 L 34.5 9.2 L 36.5 8.4 L 38.7 7.6 L 40.9 6.9 L 43.3 6.1 L 45.7 5.4 L 48.2 4.6 L 50.6 3.8 L 53.1 3.1 L 55.5 2.3 L 57.9 1.6 L 60.2 0.8'
const closing = [
 'מיקה סוגרת את התיק. הפעם הרוכסן נסגר בלי שאף אחד יישב עליו.',
 'התמנון משאיר שני תגים על המדף. ״למחברת״ בצד אחד, ״בקופה״ בצד השני.',
 'מיקה מעבירה את סימן הירח לשבוע הבא. הצנצנת נשארת במקום.',
 'השיט או המדבקה יכולים לחכות. הפיקניק והדרך הביתה מסתדרים.',
 'מיקה משאירה את המודעה על העץ. את השאלה הטובה היא לוקחת איתה.',
 'הדוכן נפתח לרגע. כל המטבעות עשויים מנייר, אבל הרעיונות אמיתיים.',
 'מגירה נפתחת בנקישה. תום מחזיק גלויה סגורה ואומר: ״בשביל זאת נצטרך לחכות.״',
 'מיקה משאירה את האגוזים לסירה בקופה. מחר הם יוצאים בזמן.',
 'שני הקווים יוצאים יחד. מיקה מסמנת בעיפרון את המקום שבו הם נפרדים.',
 'תום אוסף את האגוזים שנשארו. ״עכשיו אנחנו יודעים לשאול גם איזה מין מזג אוויר מגיע.״',
 'מיקה מדביקה את הכותרת הקטנה על הסל. היא אומרת בדיוק מה קרה, לא יותר.',
 'מיקה מכוונת את הטלסקופ. האורות נדלקים בין העצים, ותום מחכה ליד השביל.',
]
const destinations={
 '1.1':['לבחור מה נשאר בחוץ','לספר למה','לעדכון על המסלול','לגלות מה השתנה'],
 '1.2':['לבחור מה מחכה לפעם הבאה'],
 '2.1':['להשוואת המחברות'],
 '2.2':['לקנייה של הקבוצה'],
 '3.1':['ללוח השבועות'],
 '4.1':['לסכום ששומרים בצד'],
 '4.2':['לסכם מה שינינו'],
 '5.1':['לבחור מה עוד לבדוק'],
 '6.1':['לקבלה על החומרים'],
 '6.2':['לנסות מחיר במשחק'],
 '7.1':['לסכום החדש במגירות'],
 '7.2':['לפתוח את גלויות הגינה'],
 '8.1':['לקרוא מה אומרת הגלויה'],
 '9.1':['לבנות את התוספת'],
 '9.2':['לקרוא את הגרף'],
 '10.1':['לספור מה נשאר'],
 '10.2':['לחבר את מה שנשאר'],
 '11.1':['להשוות בין הסלים'],
 '11.2':['לבחירת הכותרת'],
 '12.1':['לפתוח את קלף הגשם','לסכם מה עבד'],
 '12.2':['לגלות מה חסר','להחליט בלי להתחייב'],
}
const Press = ({children,...props}) => <button type="button" {...props}>{children}</button>
const Num = ({children}) => <bdi dir="ltr">{children}</bdi>

function usePageFocus(key) {
 const ref=useRef(null)
 useEffect(()=>{ref.current?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})},[key])
 return ref
}

function Voice({script, stageKey, label='השמעת ההנחיה'}) {
 const [voice,setVoice]=useState(null)
 const [reading,setReading]=useState(false)
 const [hasHe,setHasHe]=useState(true)
 const [clipDead,setClipDead]=useState(false)
 const audioRef=useRef(null)
 const clip=clipDead?null:recordingFor(script)
 const system=typeof window==='undefined'?null:window.speechSynthesis
 useEffect(()=>{
  if(!system)return
  const get=()=>{
   const he=system.getVoices().filter(v=>/^he(?:-|$)/i.test(v.lang))
   const pick=he.find(v=>v.localService&&/carmit|hila|female/i.test(v.name))
    ||he.find(v=>/carmit|hila|female/i.test(v.name))
    ||he.find(v=>v.localService)
    ||he[0]||null
   setVoice(pick)
   setHasHe(he.length>0)
  }
  get();system.addEventListener('voiceschanged',get)
  return ()=>system.removeEventListener('voiceschanged',get)
 },[system])
 useEffect(()=>()=>{system?.cancel();audioRef.current?.pause()},[system,stageKey])
 if(!clip&&!hasHe)return <p className="trail-voice-note">במכשיר הזה אין קריינות עברית מובנית. אפשר לקרוא את הטקסט על המסך.</p>
 if(!clip&&!voice)return null
 return <Press className="trail-voice" onClick={()=>{
  if(reading){system?.cancel();audioRef.current?.pause();setReading(false);return}
  if(clip){
   const el=audioRef.current||new Audio(clip)
   audioRef.current=el
   el.onended=()=>setReading(false)
   el.onerror=()=>{setClipDead(true);setReading(false)}
   el.currentTime=0
   el.play().then(()=>setReading(true)).catch(()=>{setClipDead(true);setReading(false)})
   return
  }
  const utter=new SpeechSynthesisUtterance(script)
  utter.voice=voice;utter.lang='he-IL';utter.rate=0.98
  utter.onend=utter.onerror=()=>setReading(false)
  system.speak(utter);setReading(true)
 }}>{reading?'■ עצירת הקריינות':'◖ '+label}</Press>
}

function Bars({items}) {
 return <div className="trail-facts">{items.map(s=><span key={s}>{s}</span>)}</div>
}

const priceRows=[['לחמנייה',4,4,4],['מחברת',10,10,20],['תפוח',3,3,3]]
function DataTable({headers,rows,caption}) {
 return <table className="trail-table"><caption>{caption}</caption><thead><tr>{headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>
 {rows.map(([name,...values])=><tr key={name}><th scope="row">{name}</th>{values.map((v,i)=><td key={i}>{v}</td>)}</tr>)}
 </tbody></table>
}

function Visual({stage,input,result}) {
 const {kind,visual}=stage
 if(kind==='graph')return <>
 <svg className="trail-graph" viewBox="0 0 300 126" role="img" aria-label="מקו בסיס 100 שני הקווים מגיעים ל־110, ואז א׳ עולה ל־121 וב׳ יורד ל־88">
  <path d="M26 13V110H271" stroke="#bca981" fill="none"/><path d="M39 71L146 50L250 25" stroke="#21614f" strokeWidth="5" fill="none"/><path d="M39 71L146 50L250 96" stroke="#934526" strokeWidth="4" strokeDasharray="7 5" fill="none"/><g fill="#29382b" fontSize="15"><text x="265" y="29">א׳</text><text x="265" y="101">ב׳</text></g>
 </svg><DataTable headers={['קו','תחילה','שנה ראשונה','שנה שנייה']} rows={[[ 'א׳',100,110,121],['ב׳',100,110,88]]} caption="אגוזים במשחק"/>
 </>
 if(kind==='prices')return <DataTable headers={['פריט','בהתחלה','באמצע','עכשיו']} rows={priceRows.map((r,i)=>stage.showAll||result||input.includes(i)?r:[r[0],'—','—','—'])} caption="מחירים באגוזים"/>
 if(kind==='gardens')return <DataTable headers={['תוכנית','גינה א׳','גינה ב׳','גינה ג׳']} rows={[[ 'א׳',input.includes(0)?0:100,0,0],['ב׳',input.includes(1)?0:40,30,30]]} caption="אגוזים בכל גינה"/>
 if(kind==='drought')return <DataTable headers={['סבב חדש','גינה א׳','גינה ב׳','גינה ג׳']} rows={[[ 'אגוזים',...([40,30,30].map((v,i)=>v-(input.includes(i)?10:0)))]]} caption="אגוזים בכל גינה"/>
 if(kind==='savings')return <><Bars items={visual}/><div className="trail-path" aria-label="מסלול חיסכון, 15 מתוך 60">{Array.from({length:12},(_,i)=><span key={i} data-filled={i<3}/>)}</div></>
 if(kind==='drawers')return <><Bars items={visual}/><div className="trail-drawers" aria-hidden="true">{Array.from({length:10},(_,i)=><span key={i}>{result?Number(stage.options[input[0]].label):i+1}</span>)}</div></>
 return visual ? <Bars items={visual}/> : null
}

function Options({stage,input,history,change,locked}) {
 const {kind,options,multiple,limit,preview,empty}=stage
 const available=stage.available?.(history)
 const toggle=i=>{
  if(locked)return
  if(!multiple){change([i]);return}
  if(input.includes(i)){change(input.filter(v=>v!==i));return}
  if(!limit||input.length<limit)change([...input,i])
 }
 const budget=kind==='budget'?stage.budget-input.reduce((sum,i)=>sum+options[i].price,0):null
 return <>
 {kind==='bag'&&<div className="trail-bag" aria-label={`בתיק ${input.length} מתוך שלושה מקומות`}>
  {Array.from({length:3},(_,i)=><span key={i}>{input[i]===undefined?'מקום פנוי':options[input[i]].label}</span>)}
 </div>}
 {budget!==null&&<div className="trail-meter" role="status">{budget<0?<><Num>{-budget}</Num> אגוזים מעל התקציב</>:<>שומרים למחר <Num>{budget}</Num> מתוך <Num>{stage.budget}</Num></>}</div>}
 <div className={options.length===3&&options.every(x=>/^\d+$/.test(x.label))?'trail-options trail-compact':'trail-options'} role="group" aria-label="בחירות">
 {options.map((o,i)=>(!available||available.includes(i))&&<Press key={i} data-choice={i} className="trail-option" aria-pressed={input.includes(i)} disabled={locked||Boolean(limit&&!input.includes(i)&&input.length>=limit)} onClick={()=>toggle(i)}>
 {o.icon&&<span className="trail-icon" aria-hidden="true">{o.icon}</span>}<span>{o.label}</span>
 {o.price!==null&&o.price!==undefined&&<small><Num>{o.price}</Num> אגוזים{o.time&&<> · <Num>{o.time}</Num></>}</small>}
 {input.includes(i)&&<span className="trail-selected" aria-hidden="true">{doneMark}</span>}
 </Press>)}
 </div>
 {empty&&<Press className="trail-linkbutton" disabled={locked||input.length===0} onClick={()=>change([])}>{input.length===0?'✓ '+empty:empty}</Press>}
 {stage.preview&&input.length>0&&<p className="trail-preview" role="status">{preview[input[0]]}</p>}
 {kind==='dialogue'&&input.length>0&&<ul className="trail-dialogue" aria-live="polite">
 {input.map(i=><li key={i}><b>{options[i].label}</b><br/>{['שרשרת אורות אחת.','12 אגוזים ועוד תוספת שלא צוינה.','מחר.','זה לא מסביר את התנאים.'][i]}</li>)}</ul>}
 </>
}

function Counters({stage,input,change,locked}) {
 const distributing=stage.kind==='distribute'
 return <div className="trail-counters">{stage.rows.map((r,i)=>{
  const n=input[i]||0
  const cap=distributing?r.price/r.count:Math.floor(100/r.price)
  const changeBy=delta=>change(stage.rows.map((_,j)=>i===j?n+delta:(input[j]||0)))
  return <section key={r.name} aria-label={r.name} data-counter={i}>
   <h3>{r.name}</h3><p>{distributing?<><Num>{r.count}</Num> מחברות · <Num>{r.price}</Num> אגוזים לחבילה</>:<>סל של <Num>100</Num> אגוזים · <Num>{r.price}</Num> למחברת</>}</p>
   <div className="trail-books" aria-hidden="true">{Array.from({length:distributing?r.count:n},(_,j)=><span key={j}>📒{distributing&&<small>{n}</small>}</span>)}</div>
   <p className="trail-count" role="status" aria-atomic="true">{distributing?<>נשאר לחלק <Num>{r.price-n*r.count}</Num></>:<>בסל <Num>{n}</Num> · נותרו <Num>{100-n*r.price}</Num></>}</p>
   <div className="trail-adjust"><Press data-inc="" disabled={locked||n>=cap} onClick={()=>changeBy(1)}>{distributing?'אגוז לכל מחברת':'הוספת מחברת'}</Press>
   <Press disabled={locked||n<=0} onClick={()=>changeBy(-1)}>{distributing?'פחות אגוז לכל מחברת':'הסרת מחברת'}</Press></div>
  </section>
 })}</div>
}

const welcomeTitle='מיקה, תיק אחד ויער שלם'
const welcomeStory='״כשהשמש תשקע, נחפש כוכבים,״ אומרת מיקה. היא מושכת ברוכסן. התיק לא נסגר.'
const welcomeRole='עזרו למיקה ולתום לבחור מה לקחת, על מה להוציא אֱגוֹזֵי משחק, ומה לשמור להפתעות. אם משהו לא מסתדר, אפשר לנסות אחרת.'

function nextStation(p) {
 const active=chapters.find(c=>c.id===p.trailLast&&!p.done.includes(c.id))
 return active||chapters.find(c=>!p.done.includes(c.id))
}

function Welcome({p}) {
 const focus=usePageFocus('welcome')
 const resume=nextStation(p)
 const returning=Boolean(p.trailLast||p.done.length||p.challenges.length||p.missions.length)
 return <section className="trail-welcome">
  <div className="trail-welcome-art">
   <img src={portrait} alt="מיקה הסנאית מחזיקה בלוט, בפתח היער" width={320} height={320} fetchPriority="high"/>
  </div>
  <div className="trail-welcome-copy">
   <p className="trail-kicker">המסע של מיקה</p>
   <h1 ref={focus} tabIndex="-1">{returning?'טוב שחזרתם ליער':welcomeTitle}</h1>
   {returning
    ? <p>{resume?'אפשר להמשיך מאיפה שעצרתם, או לבחור תחנה במפה.':'הדלקתם את היער! אפשר לחזור לכל תחנה דרך המפה.'}</p>
    : <><p>{welcomeStory}</p><p>{welcomeRole}</p></>}
   <div className="trail-welcome-actions">
    {resume&&<Link className="trail-cta" to={chapterHref(resume.id)}>{returning?'ממשיכים: '+resume.title:'פותחים את התיק'}</Link>}
    <Link className={resume?'trail-welcome-map':'trail-cta'} aria-label="למפת היער" to="/map">למפת היער</Link>
   </div>
   {!returning&&<Voice script={welcomeStory+' '+welcomeRole} stageKey="welcome" label="השמעת הסיפור"/>}
   {!returning&&<p className="trail-welcome-note">האגוזים במשחק. לא מוציאים כסף אמיתי.</p>}
  </div>
 </section>
}

function MapPage({p}) {
 const focus=usePageFocus('map')
 const resume=nextStation(p)
 return <>
 <section className="trail-card trail-map-intro">
  <p className="trail-kicker">שתים־עשרה תחנות</p><h1 ref={focus} tabIndex="-1">מפת היער</h1>
  <p>אפשר להמשיך במסלול או לבחור תחנה במפה.</p>
  {resume&&<Link className="trail-cta" to={chapterHref(resume.id)}>{p.trailLast||p.done.length?'ממשיכים: '+resume.title:'פותחים את התיק'}</Link>}
 </section>
 <section className="trail-illustrated-map" aria-labelledby="trail-path-title">
  <h2 id="trail-path-title">השביל בין העצים</h2>
  <p>לחצו על מספר כדי לפתוח תחנה. אפשר לבקר בכל תחנה.</p>
  <div className="trail-map-key" aria-label="מקרא המפה">
   <span><span className="trail-key-next" aria-hidden="true"/>התחנה הבאה</span>
   <span><span className="trail-key-done" aria-hidden="true">✓</span>תחנה שהושלמה</span>
  </div>
  <div className="trail-map-art">
   <img src={forest} alt="" className="trail-map-forest" width={1200} height={800}/>
   <svg className="trail-map-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path d={trailCurve} transform="translate(0 100) scale(1 -1)" fill="none" vectorEffect="non-scaling-stroke"/>
    <path d={trailCurve} transform="translate(0 100) scale(1 -1)" fill="none" vectorEffect="non-scaling-stroke"/>
   </svg>
   <ol aria-label="תחנות על שביל היער">{chapters.map((c,i)=>{
    const [x,y]=trailStops[i]
    const complete=p.done.includes(c.id)
    const current=c.id===resume?.id
    return <li key={c.id} style={{left:x+'%',top:y+'%'}}>
     <Link className="trail-map-stop" to={chapterHref(c.id)} data-complete={complete||undefined} data-stop={c.id}
      aria-current={current?'step':undefined}
      aria-label={'תחנה '+c.id+': '+c.title+(complete?', הושלמה':current?', התחנה הבאה':'')}>
      <Num>{c.id}</Num>{complete&&<span aria-hidden="true">✓</span>}
     </Link>
    </li>
   })}</ol>
  </div>
 </section>
 <details className="trail-station-list"><summary>כל התחנות ברשימה</summary>
 <div className="trail-map">{[0,4,8].map((start,index)=><section key={start}>
  <h2><span aria-hidden="true">{zoneIcons[index]}</span> {chapters[start].zone}</h2>
  <ol>{chapters.slice(start,start+4).map(c=><li key={c.id}>
  <Link to={chapterHref(c.id)} className={c.id===resume?.id?'trail-map-current':''}>
   <span className="trail-map-icon" aria-hidden="true">{icons[c.id-1]}</span><span><small>תחנה <Num>{c.id}</Num></small><strong>{c.title}</strong></span>
   {p.done.includes(c.id)&&<span aria-label="הושלמה">{doneMark}</span>}
  </Link></li>)}</ol>
 </section>)}</div>
 </details>
 </>
}

function Grownups({reset}) {
 const focus=usePageFocus('grownups')
 return <article className="trail-card">
 <p className="trail-kicker">למבוגרים</p><h1 ref={focus} tabIndex="-1">איך היער עובד</h1>
 <p>שתים־עשרה תחנות לילדים בגילי 8–12. בוחרים, מנסים, ורואים מה משתנה. אפשר לחזור לכל תחנה בלי לאבד הישגים. משימות ההמשך הן רשות.</p>
 <p>כל האגוזים, המחירים והעסקאות בדויים. אין רכישות, פרסומות, כניסה לחשבון או הקלטה. ההתקדמות נשמרת רק במכשיר הזה. אם שמרתם רשומה ביומן בגרסה הקודמת, אפשר עדיין לקרוא אותה בתחנה שלה.</p>
 <p>הקראה זמינה כשמותקן קול מקומי בעברית. בלי קול עברי כל ההנחיות נשארות זמינות כטקסט.</p>
 <Press className="trail-option" onClick={()=>{if(window.confirm('למחוק את ההתקדמות במכשיר הזה?'))reset()}}>מחיקת ההתקדמות במכשיר</Press>
 <p>טקסט ופדגוגיה: נועה מורד ואיל איזנמן. פיתוח: צוות מיקה.</p>
 </article>
}

function SavedJournal({note,moods}) {
 const text=typeof note==='string'?note:''
 const list=(Array.isArray(moods)?moods:[moods]).filter(mood=>typeof mood==='string'&&mood.trim())
 if(!text.trim()&&!list.length)return null
 return <details className="trail-card trail-saved-journal">
  <summary>מה שמרתם ביומן בתחנה הזאת?</summary>
  {text.trim()&&<p className="trail-journal-note" dir="auto">{text}</p>}
  {list.length>0&&<ul aria-label="הרגשות ששמרתם">{list.map((mood,i)=><li dir="auto" key={i}>{mood}</li>)}</ul>}
 </details>
}

function Lesson({chapter,p,update}) {
 const {id,title,challenges}=chapter
 const state=p.trail?.[id]||blank()
 const {part,round,input,history,carry,locked}=state
 const challenge=challenges[part-1]
 const sequence=stages[challenge?.id]
 const stage=sequence?.[round]
 const [hint,setHint]=useState('')
 const [bonus,setBonus]=useState(false)
 const focus=usePageFocus(part+'-'+round)
 const cta=useRef(null)
 const persist=(next,complete=false,completedChallenge=null)=>{
  update({...p,trail:{...p.trail,[id]:next},trailLast:id,
   done:complete&&!p.done.includes(id)?[...p.done,id]:p.done,
   challenges:completedChallenge&&!p.challenges.includes(completedChallenge)?[...p.challenges,completedChallenge]:p.challenges})
 }
 const step=()=>{
  if(!stage)return
  const next=state.declined?null:sequence[round+1]
  if(next){persist({...state,round:round+1,input:next.carry?(carry[next.carry]||[]):[],history:[...history,input],locked:false})}
  else persist({...blank(part+1),carry},part===2,challenge.id)
  setHint('')
 }
 const check=()=>{
  const issue=verdict(stage,input,history)
  setHint(issue==='נבדוק שוב את הנתונים. אפשר לשנות את הבחירה בלי להתחיל מחדש.'&&longHint?longHint:issue||'')
  if(issue)return
  persist({...state,locked:true,carry:stage.carry?{...carry,[stage.carry]:input}:carry})
  requestAnimationFrame(()=>cta.current?.focus({preventScroll:true}))
 }
 const decline=()=>{
  persist({...state,locked:true,declined:true})
  setHint('')
  requestAnimationFrame(()=>cta.current?.focus({preventScroll:true}))
 }
 const change=value=>{persist({...state,input:value});setHint('')}
 const longHint=challenge?.hint
 const lastInChallenge=Boolean(sequence&&round===sequence.length-1)
 const after=state.declined?'להדליק את האורות':stage?.next||(lastInChallenge?(part===1?'לאתגר: '+challenges[1].title:(id===12?'להדליק את האורות':'לסיום התחנה')):destinations[challenge?.id]?.[round]||'לשלב הבא')
 const feedback=state.declined?stage?.decline?.feedback:typeof stage?.pass==='function'?stage.pass(history,input):stage?.pass||(lastInChallenge&&!challenge.feedback.includes('{')&&!challenge.feedback.includes(' / ')?challenge.feedback:'✓ אפשר להמשיך.')
 return <>
 <div className="trail-status"><span>תחנה <Num>{id}</Num> מתוך <Num>12</Num></span>
 <progress aria-label="התקדמות בתחנה" value={part} max={3}/><span>{part===0?'פתיחה':part===3?'סיום':<>אתגר <Num>{part}</Num> מתוך <Num>2</Num></>}</span></div>
 {!challenge ? <article className="trail-card trail-story">
  <span className="trail-token" aria-hidden="true">{part===3&&id===12?'✨':icons[id-1]}</span>
  <p className="trail-kicker">{chapter.zone}</p><h1 tabIndex="-1" ref={focus}>{part===3&&id===12?'היער נדלק':title}</h1>
  {part===0?<><p>{chapter.opening}</p><Press className="trail-cta" onClick={()=>persist(blank(1))}>לאתגר: {challenges[0].title}</Press></>:<>
   <p>{closing[id-1]}</p><p className="trail-takeaway">{chapter.takeaway}</p>
   <Link className="trail-cta" to={id===12?'/map':chapterHref(id+1)}>{id===12?'בחזרה למפת היער':'התחנה הבאה: '+chapters[id].title}</Link>
   <details open={bonus} onToggle={e=>setBonus(e.currentTarget.open)}><summary>אתגר קטן מחוץ למסך · רשות</summary><p>{chapter.bonus}</p></details>
   <Press className="trail-linkbutton" onClick={()=>persist(blank(0))}>לשחק שוב בתחנה</Press>
  </>}
 </article>:<article className="trail-card trail-exercise" data-challenge={challenge.id} data-stage={round}>
 <div className="trail-scene"><img src={portrait} alt=""/><p>{round===0?challenge.scene:('שלב '+(round+1)+' מתוך '+sequence.length)}</p></div>
 <h1 tabIndex="-1" ref={focus}>{challenge.title}</h1>
 {round===0&&<p className="trail-context">{challenge.context}</p>}
 <h2>{stage.prompt}</h2>
 <Voice key={part+'-'+round} script={narrationFor(challenge,stage,round)} stageKey={part+'-'+round}/>
 {!state.declined&&<>
  <Visual stage={stage} input={input} result={locked}/>
  {stage.rows?<Counters stage={stage} input={input} change={change} locked={locked}/>:<Options stage={stage} input={input} history={history} change={change} locked={locked}/>}
 </>}
 {stage.decline&&!locked&&<Press className="trail-linkbutton" onClick={decline}>{stage.decline.label}</Press>}
 {hint&&<div className="trail-feedback trail-retry" role="status"><b>עוד רגע</b> {hint}</div>}
 {locked&&<div className="trail-feedback" role="status"><b aria-hidden="true">✓</b> {feedback}</div>}
 <div className="trail-actions">
  {locked?<button className="trail-cta" ref={cta} type="button" data-next="" onClick={step}>{after}</button>:<Press className="trail-cta" data-check="" onClick={check}>{stage.check||'בדיקת הבחירה'}</Press>}
  {!locked&&longHint&&<details><summary>רמז</summary><p>{(typeof stage.hint==='function'?stage.hint(history):stage.hint)||longHint}</p></details>}
 </div>
 </article>}
 <SavedJournal note={p.journal?.[id]} moods={p.feelings?.[id]}/>
 {!(id===12&&part===3)&&<div className="trail-lesson-return"><Link className="trail-linkbutton" to="/map">חזרה למפת היער</Link></div>}
 </>
}

export default function Trail(){
 const {p,update,ready,reset}=useCourse()
 const route=useRoute()
 const match=route.match(/^\/lesson\/(\d+)$/)
 const id=match?Number(match[1]):null
 const chapter=chapters[id-1]
 return <div className="trail-app" dir="rtl" lang="he" data-release={release}>
 <a href="#trail-main" className="trail-skip" onClick={e=>{e.preventDefault();document.getElementById('trail-main').focus()}}>דילוג לתוכן</a>
 <header className="trail-header"><Link to="/" className="trail-brand"><span aria-hidden="true">✦</span> מיקה הסנאית</Link><nav aria-label="ניווט"><Link to="/map">מפת היער</Link><Link to="/grownups">למבוגרים</Link></nav></header>
 <main id="trail-main" tabIndex="-1">{!ready?<p>רגע, פותחים את המפה…</p>:chapter?<Lesson key={id} {...{chapter,p,update}}/>:route==='/grownups'?<Grownups reset={()=>{reset();navigate('/')}}/>:route==='/'?<Welcome p={p}/>:<MapPage p={p}/>}</main>
 <footer>מיקה הסנאית · בלי פרסומות · ההתקדמות נשמרת במכשיר</footer>
 </div>
}
