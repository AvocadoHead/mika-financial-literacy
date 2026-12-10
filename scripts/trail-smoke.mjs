// Install playwright-core separately, then set PLAYWRIGHT_MODULE to its index.mjs.
// Run against a production build served by vite preview.
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/chromium',args:['--no-sandbox']})
const app=process.env.MIKA_PREVIEW_URL||'http://127.0.0.1:4194/'
const key='mika-progress-v1'
const replacementRounds=new Set(['1.1:4','2.1:1','3.1:1','3.2:0','4.2:1','5.1:1','5.2:0','7.2:1','10.1:0'])
const playedReplacements=new Set()
const solutions=[
 [[[0,4],[2],[1],[2,3],[0,1]],[[0,2],[1]]],
 [[{counts:[4,5]},[0]],[[0],[1]]],
 [[[1],[1]],[[1]]],
 [[[1],[1]],[[0,4],[0,1,2]]],
 [[[1,2],[0,1]],[[0,1]]],
 [[[2],[1]],[[0],[1]]],
 [[[1],[2]],[[2],[0,1,2]]],
 [[[0,1,2],[1]],[[0]]],
 [[[1],[1]],[[0],[1]]],
 [[[0,1],[0]],[[0,1,2],[1]]],
 [[{counts:[10,5]},[2]],[[0,1,2],[1]]],
 [[[0,1],[1],[0]],[[1],[1],[0]]],
]
try {
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const page=await ctx.newPage(), errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',r=>{if(/analytics/i.test(r.url())||(/\.mp3/i.test(r.url())&&!playedReplacements.has(r.url()))) errors.push(r.url())})
 await page.goto(app)
 await page.getByRole('link',{name:'פותחים את התיק'}).click()
 let seen=[]
 for(const [chapter,exercises] of solutions.entries()){
  await page.getByRole('button',{name:/לאתגר:/}).click()
  for(const [ex,rounds] of exercises.entries()){
   const id=`${chapter+1}.${ex+1}`
   for(const [round,solution] of rounds.entries()){
    const stage=page.locator(`[data-challenge="${id}"][data-stage="${round}"]`)
    await stage.waitFor()
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,`${id} overflows`)
    if(id==='1.1'&&round===0){
      await stage.locator('[data-check]').click()
      assert.match(await stage.locator('.trail-retry').innerText(),/למלא/)
      await stage.locator('[data-choice="0"]').focus()
      await page.keyboard.press('Space')
      assert.equal(await stage.locator('[data-choice="0"]').getAttribute('aria-pressed'),'true')
      await page.reload()
      assert.equal(await stage.locator('[data-choice="0"]').getAttribute('aria-pressed'),'true')
    }
    if(id==='1.1'&&round===3){
     assert.equal(await stage.locator('.trail-bag').innerText().then(x=>x.includes('מחברת ציור')),true)
     await stage.locator('[data-check]').click()
     await stage.locator('.trail-retry').waitFor()
     await stage.locator('[data-choice="4"]').click()
    }
    if(id==='1.2'&&round===0){
     if(process.env.MIKA_SCREENSHOT) await page.screenshot({path:process.env.MIKA_SCREENSHOT,fullPage:true})
     await stage.locator('[data-choice="0"]').click()
     await stage.locator('[data-choice="1"]').click()
     await stage.locator('[data-check]').click()
     assert.match(await stage.locator('.trail-retry').innerText(),/באותה שעה/)
     await stage.locator('[data-choice="1"]').click()
    }
    if(['1.1:4','4.2:1','5.1:1','5.2:0','7.2:1'].includes(`${id}:${round}`)){
     const prompt=stage.getByRole('heading',{level:2})
     assert.match(await prompt.innerText(),/סמנו את כל/)
     await stage.locator('[data-choice="0"]').click()
     await stage.locator('[data-check]').click()
     await stage.locator('.trail-retry').waitFor()
     assert.equal(await stage.locator('[data-next]').count(),0)
    }
    if(id==='3.2'&&round===0) assert.doesNotMatch(await stage.locator('.trail-facts').innerText(),/10|עשירי/)
    if(id==='9.2'&&round===0) assert.doesNotMatch(await stage.locator('.trail-facts').innerText(),/22|88/)
    if(id==='2.1'&&round===1) assert.equal(await stage.locator('.trail-option small').count(),0)
    if(process.env.MIKA_CHECK_REPLACEMENT_AUDIO&&replacementRounds.has(`${id}:${round}`)){
     const clipUrl=new URL(`audio/trail/${id}-r${round}-pedagogy.mp3`,app).href
     const response=page.waitForResponse(r=>r.url()===clipUrl)
     playedReplacements.add(clipUrl)
     await stage.getByRole('button',{name:/השמעת ההנחיה/}).click()
     const received=await response
     assert.ok([200,206].includes(received.status()),clipUrl)
     assert.match(received.headers()['content-type'],/^audio\//)
     const stop=stage.getByRole('button',{name:/עצירת הקריינות/})
     await stop.click()
     await stage.getByRole('button',{name:/השמעת ההנחיה/}).waitFor()
    }
    if(process.env.MIKA_PEDAGOGY_SCREENSHOTS&&['1.1:4','3.2:0','4.2:1','7.2:1','9.2:0'].includes(`${id}:${round}`))
     await page.screenshot({path:process.env.MIKA_PEDAGOGY_SCREENSHOTS+`/mika-${id}-r${round}.png`,fullPage:true})
    if(id==='11.2'&&round===1){
     const evidence=stage.getByRole('table',{name:'מחירים באגוזים'})
     assert.equal(await evidence.locator('td').count(),9)
     assert.doesNotMatch(await evidence.innerText(),/—/)
     assert.match(await evidence.getByRole('row',{name:/מחברת/}).innerText(),/20/)
    }
    if(id==='12.1'&&round===1){
     assert.equal(await stage.locator('[data-choice="0"]').getAttribute('aria-pressed'),'true')
     assert.equal(await stage.locator('[data-choice="1"]').getAttribute('aria-pressed'),'true')
     await stage.locator('[data-check]').click()
     assert.match(await stage.locator('.trail-retry').innerText(),/חסרים 2/)
     await stage.locator('[data-choice="0"]').click()
    }
    if(Array.isArray(solution)){
     for(const i of solution){
      const choice=stage.locator(`[data-choice="${i}"]`)
      if(await choice.getAttribute('aria-pressed')!=='true')await choice.click()
     }
    }else{
     for(const [i,n] of solution.counts.entries())for(let j=0;j<n;j++)await stage.locator(`[data-counter="${i}"] [data-inc]`).click()
    }
    await stage.locator('[data-check]').click()
    const issue=await stage.locator('.trail-retry').allTextContents()
    assert.deepEqual(issue,[],`${id} round ${round+1}: ${issue.join(' ')}`)
    if(id==='12.1'&&round===1)assert.match(await stage.locator('.trail-feedback').innerText(),/ויתרתם על תוספת/)
    await stage.locator('[data-next]').click()
   }
   seen.push(id)
  }
  if(chapter<11) await page.getByRole('link',{name:/התחנה הבאה:/}).click()
 }
 assert.equal(seen.length,24)
 if(process.env.MIKA_CHECK_REPLACEMENT_AUDIO)assert.equal(playedReplacements.size,replacementRounds.size)
 await page.getByRole('heading',{name:'היער נדלק'}).waitFor()
 const stored=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 assert.deepEqual(stored.done,Array.from({length:12},(_,i)=>i+1))
 assert.deepEqual(stored.challenges,seen)
 assert.deepEqual(errors,[])
 await ctx.close()
 const returning=await browser.newContext({viewport:{width:1280,height:800}})
 const desktop=await returning.newPage()
 await desktop.addInitScript(k=>{if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({
  done:[1], challenges:['1.1','1.2','2.1'], missions:[1],journal:{1:'פתק בדיקה'},feelings:{1:['שמח']}
 }))},key)
 await desktop.goto(app+'#/lesson/1')
 const openSavedJournal=async()=>{
  const past=desktop.locator('.trail-saved-journal')
  await past.locator('summary').click()
  await past.getByText('פתק בדיקה',{exact:true}).waitFor()
  await past.getByRole('list',{name:'הרגשות ששמרתם'}).getByText('שמח',{exact:true}).waitFor()
 }
 await openSavedJournal()
 await desktop.getByRole('link',{name:'מפת היער',exact:true}).click()
 const priorStops=desktop.getByRole('list',{name:'תחנות על שביל היער'})
 await priorStops.getByRole('link',{name:/^תחנה 1:.*הושלמה/}).waitFor()
 assert.equal(await priorStops.locator('[aria-current="step"]').getAttribute('data-stop'),'2')
 await desktop.getByRole('link',{name:'ממשיכים: התמנון עם התג הגדול'}).click()
 await desktop.getByRole('button',{name:/לאתגר:/}).click()
 const counter=desktop.locator('[data-counter="0"]')
 assert.equal(await counter.getByRole('button',{name:'פחות אגוז לכל מחברת'}).isDisabled(),true)
 await counter.locator('[data-inc]').click()
 assert.match(await counter.getByRole('status').innerText(),/9/)
 assert.equal(await counter.getByRole('button',{name:'פחות אגוז לכל מחברת'}).isEnabled(),true)
 await desktop.reload()
 assert.match(await desktop.locator('[data-counter="0"] .trail-count').innerText(),/9/)
 const legacy=await desktop.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 assert.deepEqual(legacy.done,[1])
 assert.deepEqual(legacy.challenges,['1.1','1.2','2.1'])
 assert.deepEqual(legacy.journal,{1:'פתק בדיקה'})
 assert.deepEqual(legacy.missions,[1])
 assert.deepEqual(legacy.feelings,{1:['שמח']})
 await desktop.goto(app+'#/lesson/1')
 await openSavedJournal()
 await desktop.goto(app+'#/lesson/12')
 await desktop.getByRole('button',{name:/לאתגר:/}).click()
 await desktop.locator('[data-check]').click()
 await desktop.locator('[data-next]').click()
 await desktop.locator('[data-check]').click()
 await desktop.locator('[data-next]').click()
 await desktop.locator('[data-choice="2"]').click()
 await desktop.locator('[data-check]').click()
 await desktop.locator('[data-next]').click()
 await desktop.getByRole('button',{name:'לא תודה, בלי לברר'}).click()
 const decline=desktop.locator('[data-challenge="12.2"]')
 assert.equal(await decline.getAttribute('data-stage'),'0')
 assert.match(await decline.locator('.trail-feedback').innerText(),/לא להתחייב בלי מחיר מלא/)
 await desktop.reload()
 await desktop.getByRole('button',{name:'להדליק את האורות'}).click()
 await desktop.getByRole('heading',{name:'היער נדלק'}).waitFor()
 assert.ok((await desktop.evaluate(k=>JSON.parse(localStorage.getItem(k)).challenges,key)).includes('12.2'))
 await returning.close()

 for(const width of [320,390,1280]){
  const mobile=width<600
  const homeCtx=await browser.newContext({viewport:{width,height:mobile?640:850},isMobile:mobile,hasTouch:mobile})
  const home=await homeCtx.newPage()
  const outOfOrigin=[]
  home.on('request',request=>{
   const url=new URL(request.url())
   if(/^https?:$/.test(url.protocol)&&url.origin!==new URL(app).origin)outOfOrigin.push(url.origin)
  })
  await home.goto(app)
  const welcome=home.getByRole('heading',{name:'מיקה, תיק אחד ויער שלם'})
  await welcome.waitFor()
  assert.equal(await welcome.evaluate(el=>el===document.activeElement),true)
  const start=home.getByRole('link',{name:'פותחים את התיק'})
  assert.ok((await start.boundingBox()).y>=0)
  assert.ok(await home.getByRole('link',{name:'למפת היער'}).isVisible())
  assert.equal(await home.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true)
  const type=await home.evaluate(async()=>{
   const faces=await Promise.all([400,500,600,700,800].map(w=>document.fonts.load(w+' 16px Heebo','מיקה ABC 123')))
   return [faces.every(items=>items.length&&items.every(face=>face.status==='loaded')),getComputedStyle(document.querySelector('h1')).fontFamily,getComputedStyle(document.querySelector('main')).direction]
  })
  assert.equal(type[0],true)
  assert.match(type[1],/^Heebo/)
  assert.equal(type[2],'rtl')
  if(process.env.MIKA_WELCOME_SCREENSHOTS)await home.screenshot({path:process.env.MIKA_WELCOME_SCREENSHOTS+'/welcome-'+width+'.png',fullPage:true})
  await home.getByRole('link',{name:'למפת היער'}).click()
  await home.getByRole('heading',{name:'מפת היער'}).waitFor()
  const otherStations=home.locator('.trail-station-list')
  await otherStations.locator('summary').click()
  assert.equal(await otherStations.locator('.trail-map li').count(),12)
  await otherStations.locator('summary').click()
  const path=home.getByRole('list',{name:'תחנות על שביל היער'})
  assert.equal(await path.getByRole('link').count(),12)
  assert.equal(await path.locator('[aria-current="step"]').getAttribute('data-stop'),'1')
  assert.equal(await home.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true)
  if(process.env.MIKA_WELCOME_SCREENSHOTS)await home.screenshot({path:process.env.MIKA_WELCOME_SCREENSHOTS+'/map-'+width+'.png',fullPage:true})
  await path.getByRole('link',{name:/^תחנה 1:/}).focus()
  await home.keyboard.press('Enter')
  await home.getByRole('link',{name:'חזרה למפת היער',exact:true}).click()
  await home.getByRole('heading',{name:'מפת היער'}).waitFor()
  await home.goto(app+'#/lesson/1')
  await home.getByRole('heading',{name:'התיק שלא נסגר'}).waitFor()
  assert.match(await home.locator('.trail-story').innerText(),/רק שעתיים ביער/)
  await home.getByRole('button',{name:/לאתגר:/}).click()
  await home.locator('[data-choice="0"]').click()
  await home.goto(app)
  await home.getByRole('heading',{name:'טוב שחזרתם ליער'}).waitFor()
  if(process.env.MIKA_WELCOME_SCREENSHOTS&&width===390)await home.screenshot({path:process.env.MIKA_WELCOME_SCREENSHOTS+'/return-390.png',fullPage:true})
  await home.getByRole('link',{name:'ממשיכים: התיק שלא נסגר'}).click()
  assert.equal(await home.locator('[data-choice="0"]').getAttribute('aria-pressed'),'true')
  await home.getByRole('link',{name:'למבוגרים',exact:true}).click()
  home.once('dialog',dialog=>dialog.accept())
  await home.getByRole('button',{name:'מחיקת ההתקדמות במכשיר'}).click()
  await welcome.waitFor()
  assert.equal(await home.evaluate(k=>JSON.parse(localStorage.getItem(k)).done.length,key),0)
  assert.deepEqual(outOfOrigin,[])
  await homeCtx.close()
 }

 const voice=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const spoken=await voice.newPage()
 await spoken.addInitScript(()=>{
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],
   addEventListener:()=>{},removeEventListener:()=>{},cancel:()=>{},speak:()=>{throw Error('No device voice')}}})
 })
 const play=async(label,filename)=>{
  const button=spoken.getByRole('button',{name:label})
  await button.waitFor()
  const clip=spoken.waitForResponse(r=>r.url().endsWith('/audio/trail/'+filename+'.mp3'))
  await button.click()
  const response=await clip
  assert.ok([200,206].includes(response.status()),response.url())
  assert.match(response.headers()['content-type'],/^audio\//)
  const stop=spoken.getByRole('button',{name:/עצירת הקריינות/})
  await stop.waitFor()
  await stop.click()
  await button.waitFor()
 }
 await spoken.goto(app)
 await play(/השמעת הסיפור/,'welcome')
 await spoken.goto(app+'#/lesson/7')
 await spoken.getByRole('button',{name:/לאתגר:/}).click()
 await play(/השמעת ההנחיה/,'7.1-r0')
 await spoken.locator('[data-choice="1"]').click()
 await spoken.locator('[data-check]').click()
 await spoken.locator('[data-next]').click()
 await play(/השמעת ההנחיה/,'7.1-r1')
 await voice.close()

 console.log('24/24 challenges; 12/12 completions; mobile layout; keyboard selection; retry; reload; legacy progress; price evidence; rain feedback; direct decline; no autoplay, recorded welcome/round playback and stop without a device voice; fresh welcome, resume, map, deep link, reset, local Heebo, no cross-origin requests (320/390/1280px).')
} finally { await browser.close() }
