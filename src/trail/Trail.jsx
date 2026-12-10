import React, {useEffect,useRef,useState} from 'react'
import {Link, navigate, useRoute} from '../router.jsx'
import {useCourse} from '../store.jsx'
import portrait from '../assets/mika-avatar.jpg'
import content from './content.json'
import { stages, verdict } from './stages.js'
import './trail.css'

const chapters = content
const blank = (part=0) => ({part,round:0,input:[],history:[],carry:{},locked:false})
const icons=['🎒','📒','🔭','🛶','🪧','🔖','🗄️','🌱','⚙️','🌦️','🧺','🌙']
const release = 'forest-trail-v2.1'
const doneMark = '✓'
const chapterHref = id => '/lesson/'+id
const zoneIcons=['✦','❖','☾']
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

function Voice({script, stageKey}) {
 const [voice,setVoice]=useState(null)
 const [reading,setReading]=useState(false)
 const system=typeof window==='undefined'?null:window.speechSynthesis
 useEffect(()=>{
  if(!system)return
  const get=()=>setVoice(system.getVoices().find(v=>v.localService&&/^he(?:-|$)/i.test(v.lang))||null)
  get();system.addEventListener('voiceschanged',get)
  return ()=>system.removeEventListener('voiceschanged',get)
 },[system])
 useEffect(()=>()=>system?.cancel(),[system,stageKey])
 if(!voice)return null
 return <Press className="trail-voice" onClick={()=>{
  if(reading){system.cancel();setReading(false);return}
  const utter=new SpeechSynthesisUtterance(script)
  utter.voice=voice;utter.lang='he-IL';utter.rate=0.98
  utter.onend=utter.onerror=()=>setReading(false)
  system.speak(utter);setReading(true)
 }}>{reading?'■ עצירת הקריינות':'◖ השמעת ההנחיה'}</Press>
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
   <p className="trail-count">{distributing?<>נשאר לחלק <Num>{r.price-n*r.count}</Num></>:<>בסל <Num>{n}</Num> · נותרו <Num>{100-n*r.price}</Num></>}</p>
   <div className="trail-adjust"><Press data-inc="" disabled={locked||n>=cap} onClick={()=>changeBy(1)}>{distributing?'אגוז לכל מחברת':'הוספת מחברת'}</Press>
   <Press disabled={locked||n<=0} onClick={()=>changeBy(-1)}>{distributing?'הסרת שורה':'הסרת מחברת'}</Press></div>
  </section>
 })}</div>
}

function MapPage({p}) {
 const focus=usePageFocus('map')
 const next=chapters.find(c=>!p.done.includes(c.id))
 const active=chapters.find(c=>c.id===p.trailLast)
 const resume=active&&!p.done.includes(active.id)?active:next
 return <>
 <section className="trail-hero">
 <img src={portrait} alt="מיקה הסנאית ביער"/>
 <div><p className="trail-kicker">המסע של מיקה</p><h1 ref={focus} tabIndex="-1">ערב אחד להדליק את היער</h1>
 <p>מיקה ותום מתכננים ערב תצפית. עזרו להם לבחור מה לקחת, על מה להוציא ומה לשמור להפתעות שבדרך.</p>
 <Link className="trail-cta" to={chapterHref(resume?.id||1)}>{resume?.id===1&&!p.trailLast?'עוזרים למיקה לארוז':resume?'ממשיכים: '+resume.title:'חוזרים לתחנה הראשונה'}</Link></div>
 </section>
 <div className="trail-map">{[0,4,8].map((start,index)=><section key={start}>
  <h2><span aria-hidden="true">{zoneIcons[index]}</span> {chapters[start].zone}</h2>
  <ol>{chapters.slice(start,start+4).map(c=><li key={c.id}>
  <Link to={chapterHref(c.id)} className={c.id===resume?.id?'trail-map-current':''}>
   <span className="trail-map-icon" aria-hidden="true">{icons[c.id-1]}</span><span><small>תחנה <Num>{c.id}</Num></small><strong>{c.title}</strong></span>
   {p.done.includes(c.id)&&<span aria-label="הושלמה">{doneMark}</span>}
  </Link></li>)}</ol>
 </section>)}</div>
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
   <Link className="trail-cta" to={id===12?'/':chapterHref(id+1)}>{id===12?'בחזרה למפת היער':'התחנה הבאה: '+chapters[id].title}</Link>
   <details open={bonus} onToggle={e=>setBonus(e.currentTarget.open)}><summary>אתגר קטן מחוץ למסך · רשות</summary><p>{chapter.bonus}</p></details>
   <Press className="trail-linkbutton" onClick={()=>persist(blank(0))}>לשחק שוב בתחנה</Press>
  </>}
 </article>:<article className="trail-card trail-exercise" data-challenge={challenge.id} data-stage={round}>
 <div className="trail-scene"><img src={portrait} alt=""/><p>{round===0?challenge.scene:('שלב '+(round+1)+' מתוך '+sequence.length)}</p></div>
 <h1 tabIndex="-1" ref={focus}>{challenge.title}</h1>
 {round===0&&<p className="trail-context">{challenge.context}</p>}
 <h2>{stage.prompt}</h2>
 <Voice key={part+'-'+round} script={[round===0?challenge.context:'',stage.prompt].filter(Boolean).join(' ')} stageKey={part+'-'+round}/>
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
 <header className="trail-header"><Link to="/" className="trail-brand"><span aria-hidden="true">✦</span> מיקה הסנאית</Link><nav aria-label="ניווט"><Link to="/">מפת היער</Link><Link to="/grownups">למבוגרים</Link></nav></header>
 <main id="trail-main" tabIndex="-1">{!ready?<p>רגע, פותחים את המפה…</p>:chapter?<Lesson key={id} {...{chapter,p,update}}/>:route==='/grownups'?<Grownups reset={()=>{reset();navigate('/')}}/>:<MapPage p={p}/>}</main>
 <footer>מיקה הסנאית · בלי פרסומות · ההתקדמות נשמרת במכשיר</footer>
 </div>
}
