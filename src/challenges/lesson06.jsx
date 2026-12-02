// שיעור 6: הכנסה 40, חומרים 16, נשארו 24 במודל. 6.2 בלי הקלטה ובלי מבחן דיבור.
import React, { useState } from "react";
import { Btn } from "../ui.jsx";

const PRICE = 5, TOTAL = 8, MATERIALS = 16;

export function C61({ api }) {
  const [sold, setSold] = useState(0);
  const [paid, setPaid] = useState(false);
  const income = sold * PRICE;
  const left = income - (paid ? MATERIALS : 0);
  const check = () => {
    if (sold < TOTAL) return api.nudge(`עוד ${TOTAL - sold} סימניות למכור.`);
    if (!paid) return api.nudge("החומרים עדיין לא שולמו. העבירו 16 לקופת החומרים.");
    api.pass(`ארבעים זו הכנסה. אחרי החומרים נשארו עשרים וארבעה, הרווח בתרגיל הזה.`);
  };
  return (
    <>
      <div className="bl-meter" aria-live="polite">נמכרו <b>{sold}</b> מתוך {TOTAL}</div>
      <div className="bl-bookmarks" aria-hidden="true">{Array.from({ length: TOTAL }, (_, i) => <span key={i} className={i < sold ? "bl-lit" : ""}>🔖</span>)}</div>
      <div className="bl-actions">
        <Btn variant="secondary" disabled={sold >= TOTAL} onClick={() => { setSold(sold + 1); api.clear(); }}>מכרו סימנייה</Btn>
        <Btn variant="ghost" disabled={sold === 0 || paid} onClick={() => { setSold(sold - 1); api.clear(); }}>החזירו מכירה</Btn>
      </div>
      <div className="bl-actions">
        <Btn variant="secondary" disabled={income < MATERIALS && !paid} onClick={() => { setPaid(!paid); api.clear(); }}>{paid ? "החזירו 16 לקופה" : "העבירו 16 לחומרים"}</Btn>
      </div>
      <div className="bl-receipt" aria-live="polite">
        <div><span>קופת המכירות</span><b>{left}</b></div>
        <div><span>קופת החומרים</span><b>{paid ? MATERIALS : 0}</b></div>
        <p>{income} נכנסו · {paid ? MATERIALS : 0} יצאו · {left} נשארו</p>
      </div>
      <Btn onClick={check}>בדקו את הקופות</Btn>
    </>
  );
}

const RULES = [
  "זה משחק, לא מכירה אמיתית",
  "בפעילות אמיתית נעזרים במבוגר",
  "לא מוסרים פרטים ולא פונים לבד לזרים",
];
export function C62({ api }) {
  const [marks, setMarks] = useState({});
  const mark = (i, v) => setMarks({ ...marks, [i]: marks[i] === v ? null : v });
  return (
    <>
      <p className="bl-smallprint">לא מוקלט ולא נבדק. אפשר לעיין בכללים, לתרגל לבד או עם מבוגר, ולסמן אם רוצים.</p>
      <div className="bl-rules">
        {RULES.map((r, i) => (
          <div className="bl-card2" key={r}>
            <b>כלל {i + 1}</b>
            <span>{r}</span>
            <div className="bl-actions">
              <button type="button" aria-pressed={marks[i] === "saw"} className={marks[i] === "saw" ? "bl-selected" : ""} onClick={() => mark(i, "saw")}>צפינו</button>
              <button type="button" aria-pressed={marks[i] === "did"} className={marks[i] === "did" ? "bl-selected" : ""} onClick={() => mark(i, "did")}>תרגלנו</button>
            </div>
          </div>
        ))}
      </div>
      <Btn onClick={() => api.pass("תרגלתם איך לדבר על כסף ודוכן בלי לקנות, לשלם או לפנות לאנשים באמת.")}>סיימנו לעיין בכללים</Btn>
    </>
  );
}
