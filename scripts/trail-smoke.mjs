// Install playwright-core separately, then set PLAYWRIGHT_MODULE to its index.mjs.
// Run against a production build served by vite preview.
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/usr/bin/chromium',args:['--no-sandbox']})
const app=process.env.MIKA_PREVIEW_URL||'http://127.0.0.1:4194/'
const key='mika-progress-v1'
const solutions=[
 [[[0,4],[2],[1],[2,3],[1]],[[0,2],[1]]],
 [[{counts:[4,5]},[0]],[[0],[1]]],
 [[[1],[1]],[[1]]],
 [[[1],[1]],[[0,4],[0]]],
 [[[1,2],[0]],[[0]]],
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
 page.on('request',r=>{if(/\.mp3|analytics/i.test(r.url())) errors.push(r.url())})
 await page.goto(app)
 await page.getByRole('link',{name:'עוזרים למיקה לארוז'}).click()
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
    await stage.locator('[data-next]').click()
   }
   seen.push(id)
  }
  if(chapter<11) await page.getByRole('link',{name:/התחנה הבאה:/}).click()
 }
 assert.equal(seen.length,24)
 await page.getByRole('heading',{name:'היער נדלק'}).waitFor()
 const stored=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 assert.deepEqual(stored.done,Array.from({length:12},(_,i)=>i+1))
 assert.deepEqual(stored.challenges,seen)
 assert.deepEqual(errors,[])
 await ctx.close()
 const returning=await browser.newContext({viewport:{width:1280,height:800}})
 const desktop=await returning.newPage()
 await desktop.addInitScript(k=>{if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({
  done:[1], challenges:['1.1','1.2','2.1'], missions:[1],journal:{1:'פתק ישן'},feelings:{1:'שמח'}
 }))},key)
 await desktop.goto(app)
 await desktop.getByRole('link',{name:'ממשיכים: התמנון עם התג הגדול'}).click()
 await desktop.getByRole('button',{name:/לאתגר:/}).click()
 await desktop.locator('[data-counter="0"] [data-inc]').click()
 await desktop.reload()
 assert.match(await desktop.locator('[data-counter="0"] .trail-count').innerText(),/9/)
 const legacy=await desktop.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 assert.deepEqual(legacy.done,[1])
 assert.deepEqual(legacy.challenges,['1.1','1.2','2.1'])
 assert.deepEqual(legacy.journal,{1:'פתק ישן'})
 assert.deepEqual(legacy.missions,[1])
 assert.deepEqual(legacy.feelings,{1:'שמח'})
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
 assert.equal(await desktop.locator('[data-challenge="12.2"]').getAttribute('data-stage'),'1')
 await returning.close()
 console.log('24/24 challenge IDs; 12/12 completions; mobile layout; keyboard selection; retry; reload; legacy progress; early decline.')
} finally { await browser.close() }
