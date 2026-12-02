// שיעור 7: עשירית. 100+10=110, ואחר כך 50+5=55. שלושה חלונות: כלל קבוע ושתי דוגמאות דמיוניות.
import React, { useState } from "react";
import { Btn, Counter, NutPile } from "../ui.jsx";
import { RoundBanner } from "./frame.jsx";

export function C71({ api }) {
  const [round, setRound] = useState(1);
  const [prev, setPrev] = useState(null);
  const total = round === 1 ? 100 : 50;
  const right = total / 10;
  const [x, setX] = useState(0);
  const check = () => {
    if (x !== right) return api.nudge(`יש בקופסה שלכם ${x}. הוסיפו או הוציאו אגוזים כדי שתהיה שווה לשאר.`);
    if (round === 1) {
      return api.step(`עשירית ממאה היא עשרה. אחרי התוספת יש 110.`, {
        label: "לסבב עם 50 אגוזים",
        onClick: () => { setPrev(`בסבב הראשון: מאה, תוספת ${x}, אחרי שנה 110.`); setRound(2); setX(0); api.clear(); },
      });
    }
    api.pass("עשירית מחמישים היא חמישה. אחרי התוספת יש 55. עשירית היא גם עשרה אחוזים.");
  };
  return (
    <>
      <RoundBanner api={api} round={round} changed="מתחילים ב־50 אגוזים, ועדיין יש עשר קופסאות." summary={prev || ""} />
      <p className="bl-meter">9 קופסאות מלאות, ב־{right} אגוזים כל אחת. הקופסה העשירית ריקה.</p>
      <div className="bl-jar" key={round}>
        <span>הקופסה הריקה</span>
        <NutPile n={x} />
        <Counter label="אגוזים בקופסה הריקה" noun="אגוז בקופסה" value={x} min={0} max={20} onChange={(v) => { setX(v); api.clear(); }} />
      </div>
      <ul className="bl-lines">
        <li>התחלנו עם <b>{total}</b></li>
        <li>התוספת שבניתם: <b>{x}</b></li>
        <li>אחרי שנה: <b>{total + x}</b></li>
      </ul>
      <Btn onClick={check}>בדקו את הקופסה</Btn>
    </>
  );
}

const WINDOWS = [
  { id: 0, name: "כלל לשנה אחת", before: 100, after: 110, fixed: true },
  { id: 1, name: "אפשרות של עלייה", before: 100, after: 120 },
  { id: 2, name: "אפשרות של ירידה", before: 100, after: 80 },
];
export function C72({ api }) {
  const [open, setOpen] = useState([]);
  const [asked, setAsked] = useState(false);
  const toggle = (i) => { if (!open.includes(i)) setOpen([...open, i]); api.clear(); };
  const choose = (i) => {
    if (open.length < 3) return api.nudge(`פתחתם ${open.length} מתוך 3. פתחו את כולם.`);
    if (i !== 0) return api.nudge("זו תוצאה אפשרית שהמצאנו. חפשו איפה אמרנו מראש מה המכונה מוסיפה.");
    api.pass("בחלון הראשון קבענו כלל חשבון. חלונות העלייה והירידה מראים אפשרויות, לא את מה שיקרה.");
  };
  return (
    <>
      <p className="bl-meter">פתחתם <b>{open.length}</b> מתוך 3 · אלה דוגמאות דמיוניות, לא הבטחה.</p>
      <div className="bl-windows">
        {WINDOWS.map((w) => (
          <div className="bl-card2" key={w.id}>
            <b>{w.name}</b>
            {open.includes(w.id)
              ? <span>{w.fixed ? `100 ועוד 10 = 110` : <>לפני: {w.before}; אחרי: {w.after}</>}</span>
              : <Btn variant="secondary" onClick={() => toggle(w.id)}>פתחו חלון: {w.name}</Btn>}
          </div>
        ))}
      </div>
      {open.length === 3 && (
        <fieldset className="bl-choice">
          <legend>איזה חלון מציג כלל חשבון קבוע, ולא תרחיש שיכול לקרות?</legend>
          {WINDOWS.map((w) => <Btn key={w.id} variant="secondary" onClick={() => choose(w.id)}>{w.name}</Btn>)}
        </fieldset>
      )}
    </>
  );
}
