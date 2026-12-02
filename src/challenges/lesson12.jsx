// שיעור 12: חגיגה. בסיס 50 ואז 55, 20 לעתיד, רזרבה לפחות 10. אין בחירה אחת נכונה.
import React, { useState } from "react";
import { Btn } from "../ui.jsx";

const EXTRAS = [["music", "מוזיקה", 8], ["food", "כיבוד", 12], ["deco", "קישוטים", 6]];
export function C121({ api }) {
  const [sel, setSel] = useState({});
  const [card, setCard] = useState(false);
  const base = card ? 55 : 50;
  const cost = EXTRAS.reduce((a, [k, , c]) => a + (sel[k] ? c : 0), 0);
  const reserve = 100 - base - 20 - cost;
  const room = 100 - base - 20 - 10;
  const toggle = (k) => { setSel({ ...sel, [k]: !sel[k] }); api.clear(); };
  const check = () => {
    if (reserve < 10) return api.nudge(`נשארו ${reserve}; רצינו לפחות 10 למקרה הצורך. בחרו מה להוריד או להשאיר לפעם אחרת.`);
    if (!card) {
      return api.step("התוכנית מוכנה. פתחו את הקלף כדי לראות מה השתנה.", {
        label: "פתחו את קלף השינוי",
        onClick: () => { setCard(true); api.clear(); },
      });
    }
    api.pass(`נשארו ${reserve} למקרה הצורך ועוד 20 לעתיד. יש כמה תוכניות שיכולות לעבוד.`);
  };
  return (
    <>
      {card && <p className="bl-round"><b>קלף שינוי:</b> מקום וציוד עולים עכשיו 55. לתוספות נשאר עד {room}.</p>}
      <ul className="bl-lines">
        <li>מקום וציוד: <b>{base}</b></li><li>לעתיד: <b>20</b></li>
        <li>שומרים למקרה הצורך (לפחות 10): <b>{reserve}</b></li><li>אפשר לתוספות: עד <b>{room}</b></li>
      </ul>
      <div className="bl-ad">
        {EXTRAS.map(([k, name, c]) => (
          <button key={k} type="button" aria-pressed={!!sel[k]} className={sel[k] ? "bl-selected" : ""} onClick={() => toggle(k)}>
            <span>{name} {c}</span><small>{sel[k] ? "שמרנו" : "הסרנו"}</small>
          </button>
        ))}
      </div>
      <p className="bl-label">אפשר לחשוב, לספר או לכתוב: בחרנו ___ וויתרנו על ___ כי ___. לא חייבים לדבר בקול.</p>
      <Btn onClick={check}>{card ? "בדקו את התוכנית החדשה" : "בדקו את התוכנית"}</Btn>
    </>
  );
}

const CARDS = [
  "אפשר להסביר שוב במילים פשוטות?",
  "כמה משלמים בסך הכול? מה יכול להשתנות לרעה?",
  "צריך להחליט עכשיו, או שאפשר לחשוב ולחזור?",
];
export function C122({ api }) {
  const [shown, setShown] = useState(1);
  const [marks, setMarks] = useState({});
  const mark = (i, v) => { setMarks({ ...marks, [i]: v }); api.clear(); };
  const next = () => {
    if (!marks[shown - 1]) return api.nudge("סמנו ״ניסינו״ או ״אשמור לפעם אחרת״ ואז המשיכו.");
    setShown(shown + 1); api.clear();
  };
  const done = () => {
    if (!marks[2]) return api.nudge("סמנו ״ניסינו״ או ״אשמור לפעם אחרת״.");
    api.pass("מותר לבקש הסבר, לשאול כמה זה עולה ולחשוב לפני שמחליטים.");
  };
  return (
    <>
      <p className="bl-label">לא מוקלט ולא נשלח. אפשר לחשוב, לספר או להגיד בקול, כרצונכם.</p>
      <ol className="bl-rules">
        {CARDS.slice(0, shown).map((t, i) => (
          <li key={i}><b>{t}</b>
            <div className="bl-actions">
              <button type="button" aria-pressed={marks[i] === "tried"} className={marks[i] === "tried" ? "bl-selected" : ""} onClick={() => mark(i, "tried")}>ניסינו</button>
              <button type="button" aria-pressed={marks[i] === "later"} className={marks[i] === "later" ? "bl-selected" : ""} onClick={() => mark(i, "later")}>אשמור לפעם אחרת</button>
            </div>
          </li>
        ))}
      </ol>
      {shown < 3 ? <Btn variant="secondary" onClick={next}>הציגו את הכרטיס הבא</Btn> : <Btn onClick={done}>סיימנו את התרגול</Btn>}
    </>
  );
}
