// שיעור 3: גשר אל הטלסקופ (יעד 60 נפרד משוק המחברות)
import React, { useState } from "react";
import { Btn, Counter } from "../ui.jsx";

const GOAL = 60;
const WEEK = 5;

// 3.1 הטלסקופ עולה 60, בקופה 15, כל שבוע מוסיפים 5.
export function C31({ api }) {
  const [weeks, setWeeks] = useState(0);
  const total = 15 + weeks * WEEK;
  const check = () => {
    if (total === GOAL) return api.pass("תשעה שבועות, חמישה בכל שבוע: הגעתם ל־60.");
    if (total < GOAL) return api.nudge(`עוד ${GOAL - total} אגוזים ליעד.`);
    api.nudge(`עברתם את ${GOAL} במשימה הזאת. חזרו צעד להגיע בדיוק.`);
  };
  return (
    <>
      <div className="bl-meter" aria-live="polite">שבועות: <b>{weeks}</b> · בקופה: <b>{total}</b> מתוך {GOAL}</div>
      <progress max={GOAL} value={Math.min(GOAL, total)} aria-label={`בקופה ${total} מתוך ${GOAL}`} />
      <div className="bl-stepping" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <span key={i} className={i < weeks ? "bl-lit" : ""}>{i + 1}</span>)}</div>
      <div className="bl-actions">
        <Btn variant="secondary" onClick={() => { setWeeks(weeks + 1); api.clear(); }}>הוסיפו שבוע</Btn>
        <Btn variant="ghost" disabled={weeks === 0} onClick={() => { setWeeks(weeks - 1); api.clear(); }}>החזירו שבוע</Btn>
      </div>
      <Btn onClick={check}>בדקו את הגשר</Btn>
    </>
  );
}

// 3.2 שבוע אחד בלי תוספת: בקופה 55. בונים שוב דרך ל-60. נשימה אפשרית ואינה תנאי.
export function C32({ api }) {
  const [weeks, setWeeks] = useState(0);
  const [extra, setExtra] = useState(0);
  const total = 55 + weeks * WEEK + extra;
  const check = () => {
    if (total === GOAL) return api.pass("התוכנית השתנתה והגעתם ליעד. שבוע בלי תוספת אינו כישלון.");
    if (total < GOAL) return api.nudge(`חסרים ${GOAL - total}. בנו דרך שמגיעה ל־60.`);
    api.nudge("כאן מחפשים תוכנית שמגיעה ל־60 בדיוק.");
  };
  return (
    <>
      <ol className="bl-weeks" aria-label="תשעה שבועות">
        {Array.from({ length: 9 }, (_, i) => <li key={i} className={i === 4 ? "bl-zero" : ""}><span>שבוע {i + 1}</span><b>{i === 4 ? "+0" : "+5"}</b></li>)}
      </ol>
      <div className="bl-meter" aria-live="polite">בקופה: <b>{total}</b> · חסרים: <b>{Math.max(0, GOAL - total)}</b></div>
      <div className="bl-actions">
        <Btn variant="secondary" disabled={weeks >= 3} onClick={() => { setWeeks(weeks + 1); api.clear(); }}>הוסיפו שבוע</Btn>
        <Btn variant="ghost" disabled={weeks === 0} onClick={() => { setWeeks(weeks - 1); api.clear(); }}>החזירו שבוע</Btn>
      </div>
      <Counter label="הוספה דמיונית חד פעמית" noun="חמישה אגוזים להוספה חד פעמית" value={extra} step={5} max={10} onChange={(v) => { setExtra(v); api.clear(); }} />
      <p className="bl-smallprint">אפשר גם לקחת נשימה קצרה ולהחליף יעד. כאן מתרגלים קודם השלמה ל־60.</p>
      <Btn onClick={check}>בדקו את התוכנית</Btn>
    </>
  );
}
