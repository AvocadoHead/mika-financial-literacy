import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {stages, verdict} from '../src/trail/stages.js'
import {narrationFor} from '../src/trail/narration.js'

const content=JSON.parse(readFileSync(new URL('../src/trail/content.json',import.meta.url)))
const strip=s=>s.replace(/[\u0591-\u05C7]/g,'') // niqqud is allowed in spoken text; compare without it
const check=(id,n,input)=>verdict(stages[id][n],input)
test('12 chapters have 24 stable challenge IDs and all stages have content',()=>{
 assert.deepEqual(content.map(c=>c.id),Array.from({length:12},(_,i)=>i+1))
 assert.deepEqual(content.flatMap(c=>c.challenges.map(e=>e.id)),Object.keys(stages))
 for(const ch of content)for(const e of ch.challenges){
  assert.ok(e.context&&e.hint&&e.feedback&&e.scene)
  assert.ok(stages[e.id].every(s=>s.prompt&&(s.options||s.rows)))
 }
})
test('a useful item can become essential when conditions change',()=>{
 for(const choice of [[0],[0,1,4],[0,2,3],[0,4,5]])assert.equal(check('1.1',0,choice),null)
 assert.ok(check('1.1',0,[1,2,3]))
 assert.ok(check('1.1',3,[0,1,4]))
 assert.equal(check('1.1',3,[0,2,3]),null)
})
test('saving, combinations, time conflicts and overspending are distinct',()=>{
 for(const choice of [[],[0,2],[1,3],[2,4]])assert.equal(check('1.2',0,choice),null)
 assert.match(check('1.2',0,[0,1]),/שעה/)
 assert.match(check('1.2',0,[1,2,3]),/חסרים 2/)
})
test('compare total price and unit price without mixing them',()=>{
 assert.equal(check('2.1',0,[4,5]),null)
 assert.ok(check('2.1',0,[4,4]))
 assert.equal(check('2.2',0,[0]),null)
 assert.ok(check('2.2',0,[1]))
 assert.equal(check('2.2',1,[1]),null)
 assert.ok(check('2.2',1,[0]))
})
test('a revised lunch can maintain food and reserve in different ways',()=>{
 for(const choice of [[0,4],[1,3],[0]])assert.equal(check('4.2',0,choice),null)
 assert.ok(check('4.2',0,[4]))
 assert.ok(check('4.2',0,[2]))
})
test('safety choices do not require a particular order or collection of data',()=>{
 for(const choice of [[0,1],[1,0]])assert.equal(check('5.2',0,choice),null)
 for(const choice of [[0],[1],[2],[3],[0,1,2]])assert.ok(check('5.2',0,choice))
 assert.ok(check('12.2',0,[0,2,3]))
 assert.equal(check('12.2',0,[1]),null)
 for(const choice of [[0],[1]])assert.equal(check('12.2',2,choice),null)
})
test('scenario thresholds and final reserve are preserved',()=>{
 assert.equal(check('8.2',0,[0]),null)
 assert.ok(check('8.2',0,[1]))
 assert.ok(check('8.2',0,[2]))
 assert.equal(check('12.1',0,[0,1,2]),null)
 assert.ok(check('12.1',1,[0,1]))
 for(const choice of [[],[0,2],[1,2]])assert.equal(check('12.1',1,choice),null)
})

test('the second drawer instruction includes the new amount but not the solution',()=>{
 const prompt=strip(stages['7.1'][1].prompt)
 assert.match(prompt,/חמישים אגוזים ועשר מגירות/)
 assert.match(prompt,/שווה בשווה/)
 assert.doesNotMatch(prompt,/(?<![א-ת])חמש(?![א-ת])|(?<!\d)5(?!\d)/)
 assert.equal(check('7.1',1,[2]),null)
})
test('price evidence opens at first and remains visible when comparing headlines',()=>{
 const [reveal,compare]=stages['11.2']
 assert.equal(reveal.showAll,undefined)
 assert.equal(compare.showAll,true)
 assert.equal(verdict(compare,[1]),null)
})
test('party reflection and feedback match the two plans and preserve all valid options',()=>{
 const [,rain,reflection]=stages['12.1']
 for(const [before,after,answer,words] of [
  [[1,2],[1,2],2,/אותן תוספות/], [[0,1],[1],0,/ויתרתם/], [[0,1],[0,2],1,/שילוב אחר/],
  [[],[],2,/בלי תוספות/], [[],[2],3,/הוספתם/], [[1,2],[2,1],2,/אותן תוספות/],
 ]){
  assert.equal(verdict(rain,after),null)
  assert.equal(verdict(reflection,[answer],[before,after]),null)
  assert.notEqual(verdict(reflection,[(answer+1)%4],[before,after]),null)
  assert.match(strip(rain.pass([before],after)),words)
  assert.match(strip(rain.pass([before],after)),/עשרה אגוזים נשארו ברזרבה/)
 }
})

test('all spoken lesson rounds use explicit or already spelled-out Hebrew',()=>{
 for(const chapter of content)for(const c of chapter.challenges){
  for(const [round,stage] of stages[c.id].entries()){
   const words=strip(narrationFor(c,stage,round))
   assert.ok(words.trim(),c.id+' round '+round)
   assert.doesNotMatch(words,/[0-9%]/,c.id+' round '+round)
  }
 }
 const heard=(id,round)=>strip(narrationFor(content.flatMap(c=>c.challenges).find(c=>c.id===id),stages[id][round],round))
 assert.match(heard('2.1',0),/שלוש מחברות.*חמש מחברות.*עשרים וחמישה אגוזים/)
 assert.match(heard('3.1',1),/חמישה אגוזים בכל שבוע/)
 assert.match(heard('7.1',0),/עשר מגירות/)
 assert.match(heard('7.1',1),/חמישים אגוזים ועשר מגירות/)
 assert.doesNotMatch(heard('7.1',1),/(?<![א-ת])חמש(?![א-ת])/)
 assert.doesNotMatch(heard('9.2',0),/עשרים ושניים|שמונים ושמונה/)
 assert.match(heard('11.2',1),/לחמנייה.*מחברת.*תפוח/)
 assert.match(heard('12.1',1),/עשרה אגוזים/)
})


test('every new select-all prompt matches its exact accepted answer set',()=>{
 for(const [id,round,answer,reject] of [
  ['1.1',4,[0,1],[2]],['4.2',1,[0,1,2],[3]],['5.1',1,[0,1],[2]],
  ['5.2',0,[0,1],[2,3]],['7.2',1,[0,1,2],[]],
 ]){
  const stage=stages[id][round]
  assert.equal(stage.multiple,true,id)
  assert.match(stage.prompt,/סמנו את כל/,id)
  assert.match(narrationFor({id},stage,round),/סמנו את כל/,id)
  for(const set of [answer,[...answer].reverse()]) assert.equal(check(id,round,set),null,id)
  for(const set of [[],answer.slice(1),...reject.map(i=>[...answer,i])]) assert.ok(check(id,round,set),id)
  assert.ok(stage.pass,id)
 }
})
test('new math cues offer the data without giving away the computation',()=>{
 const [unit,saving,skip,decline]=[['2.1',1],['3.1',1],['3.2',0],['9.2',0]].map(([id,n])=>stages[id][n])
 assert.ok(unit.options.every(({price})=>price==null))
 assert.match(unit.prompt,/בכמה/)
 assert.match(saving.prompt,/אחרי כמה שבועות/)
 assert.equal(saving.preview,undefined)
 assert.doesNotMatch(skip.visual.join(' '),/10|עשירי/)
 assert.doesNotMatch(strip(narrationFor({id:'3.2'},skip,0)),/עשירי|שבוע עשר|שבוע עשרה/)
 assert.doesNotMatch(decline.visual.join(' ')+decline.hint,/22|88/)
 assert.equal(check('2.1',1,[0]),null)
 assert.equal(check('3.1',1,[1]),null)
 assert.equal(check('3.2',0,[1]),null)
 assert.equal(check('9.2',0,[0]),null)
 assert.match(stages['10.1'][0].prompt,/סמנו את הגינה שנפגעה בשתי התוכניות/)
})
