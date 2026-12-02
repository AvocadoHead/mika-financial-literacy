// שיעור 4: תקציב טיול. 40 במסגרת, רזרבה של לפחות 4 (לא חיוב של 4). אוכל מהבית: 0 אגוזי משחק.
import React, { useState } from "react";
import { Btn } from "../ui.jsx";
import { sessionCarry } from "./frame.jsx";

const BUDGET = 40;
const RESERVE = 4;
const PRICES = {
  1: { base: 26, extras: { food: 10, souvenir: 6, sticker: 2 }, baseNote: "כניסה 18 + נסיעה 8" },
  2: { base: 30, extras: { food: 12, souvenir: 8, sticker: 2 }, baseNote: "כניסה 20 + נסיעה 10" },
};
const NAMES = { food: "אוכל בדוכן", souvenir: "מזכרת", sticker: "מדבקה" };

function Trip({ api, part }) {
  const P = PRICES[part];
  const carried = part === 2 ? sessionCarry.trip : null;
  const [sel, setSel] = useState(carried || { food: false, souvenir: false, sticker: false });
  const toggle = (k) => { const next = { ...sel, [k]: !sel[k] }; setSel(next); if (part === 1) sessionCarry.trip = next; api.clear(); };
  const extrasCost = Object.keys(sel).reduce((a, k) => a + (sel[k] ? P.extras[k] : 0), 0);
  const cost = P.base + extrasCost;
  const left = BUDGET - cost;
  const room = BUDGET - RESERVE - P.base;
  const check = () => {
    if (left < RESERVE) return api.nudge(`כדי שיישארו ${RESERVE}, צריך לפנות עוד ${RESERVE - left}. נסו להסיר תוספת.`);
    if (part === 2) {
      const raised = Object.keys(sel).filter((k) => sel[k] && P.extras[k] > PRICES[1].extras[k]);
      const msg = raised.length ? `${NAMES[raised[0]]} התייקר ב־${P.extras[raised[0]] - PRICES[1].extras[raised[0]]}. ` : "";
      return api.pass(`${msg}הוצאתם ${cost} ונשארו ${left}. יש כמה פתרונות אפשריים, גם בלי תוספת.`);
    }
    api.pass(`הוצאתם ${cost} ונשארו ${left}. לא חייבים להוציא את כל הקופה.`);
  };
  return (
    <>
      {part === 2 && !carried && <p className="bl-smallprint">זו דוגמה: לא נבחרו תוספות ב־4.1, ולכן מתחילים בלי תוספות.</p>}
      <div className="bl-bar" role="img" aria-label={`בסיס ${P.base}, תוספות ${extrasCost}, רזרבה ${left} מתוך ${BUDGET}`}>
        <span style={{ flexGrow: P.base }}>בסיס {P.base}</span>
        <span style={{ flexGrow: extrasCost }} className="bl-bar-x">{extrasCost ? `תוספות ${extrasCost}` : ""}</span>
        <span style={{ flexGrow: Math.max(0, left) }} className={left < RESERVE ? "bl-over" : "bl-bar-r"}>נשאר {left}</span>
      </div>
      <p className="bl-smallprint">{P.baseNote} · לפחות {RESERVE} נשארים להפתעה · עד {room} לתוספות</p>
      <div className="bl-receipt">
        {Object.keys(NAMES).map((k) => (
          <button key={k} type="button" aria-pressed={sel[k]} className={sel[k] ? "bl-selected" : ""} onClick={() => toggle(k)}>
            <span>{sel[k] ? "✓" : "○"} {NAMES[k]}, {part === 2 && P.extras[k] !== PRICES[1].extras[k] ? `${PRICES[1].extras[k]}←${P.extras[k]}` : P.extras[k]}</span>
            <small>{sel[k] ? "הסירו מהתוכנית" : "הוסיפו לתוכנית"}</small>
          </button>
        ))}
        <p>{sel.food ? "נבחר אוכל בדוכן." : "אוכל מהבית: 0 אגוזי משחק."}</p>
        <div><span>סך ההוצאה</span><b>{cost}</b></div>
        <div><span>נשאר ברזרבה</span><b className={left < RESERVE ? "bl-over" : ""}>{left}</b></div>
      </div>
      <Btn onClick={check}>בדקו את התקציב</Btn>
    </>
  );
}
export const C41 = ({ api }) => <Trip api={api} part={1} />;
export const C42 = ({ api }) => <Trip api={api} part={2} />;
