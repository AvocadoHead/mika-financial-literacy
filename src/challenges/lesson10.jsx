// שיעור 10: שלוש גינות. 10.1: רק הראשונה מאבדת חצי. 10.2: כולן מאבדות 30%, סך הכול 70.
import React, { useState } from "react";
import { Btn, Counter } from "../ui.jsx";
import { sessionCarry } from "./frame.jsx";

function Gardens({ alloc, setAlloc, api }) {
  const used = alloc.reduce((a, b) => a + b, 0);
  const pool = 100 - used;
  return (
    <>
      <p className="bl-meter" aria-live="polite">חולקו <b>{used}</b> מתוך 100 · נותרו לחלוקה: {pool}</p>
      <div className="bl-jar-grid">
        {alloc.map((v, i) => (
          <div className="bl-jar" key={i}>
            <span>גינה {i + 1}</span>
            <b>{v}</b>
            <Counter label={`אגוזים בגינה ${i + 1}`} noun={`אגוז בגינה ${i + 1}`} value={v} step={10} min={0} max={v + pool} onChange={(x) => { setAlloc(alloc.map((y, j) => (j === i ? x : y))); api.clear(); }} />
          </div>
        ))}
      </div>
    </>
  );
}

export function C101({ api }) {
  const [alloc, setAlloc] = useState([100, 0, 0]);
  const [first, setFirst] = useState(null);
  const res = (a) => a[0] * 0.5 + a[1] + a[2];
  const check = () => {
    const used = alloc.reduce((a, b) => a + b, 0);
    if (used !== 100) return api.nudge(`התחלתם עם 100. כרגע חולקו ${used}; העבירו את היתרה למקום שתבחרו.`);
    if (first && first.alloc.join() === alloc.join()) return api.nudge("כבר בדקתם את החלוקה הזאת. נסו להעביר לפחות עשרה אגוזים לגינה אחרת.");
    if (!first) {
      setFirst({ alloc, r: res(alloc) });
      sessionCarry.split = { alloc, r: res(alloc) };
      return api.step(`בחלוקה הראשונה נשארו ${res(alloc)}. 1 מתוך 2 חלוקות נבדקו. הפגיעה היא רק בגינה הראשונה. שנו את החלוקה ובדקו שוב.`);
    }
    api.pass(`בחלוקה הראשונה נשארו ${first.r} ובשנייה ${res(alloc)}. הפגיעה הייתה רק בגינה הראשונה, ולכן משנה כמה היו בה.`);
  };
  return (
    <>
      {first && <p className="bl-round-summary">נבדקה: {first.alloc.join(" / ")}, נשארו {first.r}. 1 מתוך 2 חלוקות.</p>}
      <p>קלף העונה: הגינה הראשונה מאבדת חצי ממה שיש בה.</p>
      <Gardens alloc={alloc} setAlloc={setAlloc} api={api} />
      <Btn onClick={check}>{first ? "בדקו את החלוקה השנייה" : "פתחו את קלף העונה"}</Btn>
    </>
  );
}

export function C102({ api }) {
  const [alloc, setAlloc] = useState(sessionCarry.split ? sessionCarry.split.alloc : [40, 30, 30]);
  const [opened, setOpened] = useState(false);
  const used = alloc.reduce((a, b) => a + b, 0);
  const open = () => {
    if (used !== 100) return api.nudge("הקלף מוכן כשתחלקו את כל 100 האגוזים.");
    setOpened(true); api.clear();
  };
  const choose = (ok) => {
    if (!ok) return api.nudge("הסתכלו על הענן: הוא מעל כל שלוש הגינות.");
    api.pass("כולן איבדו שלוש עשיריות, אז יחד נשארו 70 מתוך 100. חלוקה בין גינות יכולה לעזור מול פגיעה במקום אחד, אבל לא מבטלת פגיעה בכולן.");
  };
  return (
    <>
      <p>קלף הבצורת: ענן אחד מעל שלוש הגינות. כל גינה שומרת 70% ממה שהיה בה.</p>
      <Gardens alloc={alloc} setAlloc={(a) => { setAlloc(a); setOpened(false); }} api={api} />
      {!opened && <Btn onClick={open}>פתחו את קלף הבצורת</Btn>}
      {opened && (
        <>
          <p className="bl-meter">יחד נשארו <b>70</b> מתוך 100.</p>
          <fieldset className="bl-choice">
            <legend>למה כאן נשארים 70 בכל חלוקה?</legend>
            <Btn variant="secondary" onClick={() => choose(true)}>כי כולן איבדו אותו חלק ממה שהיה בהן</Btn>
            <Btn variant="secondary" onClick={() => choose(false)}>כי רק הגינה הראשונה נפגעה</Btn>
          </fieldset>
        </>
      )}
    </>
  );
}
