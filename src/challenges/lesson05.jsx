// שיעור 5: פרסומת. בלי שדות, בלי הקלטה, בלי איסוף תשובות.
import React, { useState } from "react";
import { Btn } from "../ui.jsx";

const STRIPS = [
  { id: "a", text: "רק היום!", pressure: true },
  { id: "b", text: "כולם כבר קנו!", pressure: true },
  { id: "c", text: "גרביים זוהרות עולות 12 אגוזי משחק.", pressure: false },
  { id: "d", text: "תהיו הכי אהובים ביער!", pressure: true },
];

export function C51({ api }) {
  const [gone, setGone] = useState([]);
  const toggle = (id) => { setGone(gone.includes(id) ? gone.filter((x) => x !== id) : [...gone, id]); api.clear(); };
  const check = () => {
    const price = STRIPS.find((s) => !s.pressure);
    if (gone.includes(price.id)) return api.nudge(`הרצועה "${price.text}" נותנת מידע על המחיר. החזירו אותה ותשאירו אותה.`);
    if (gone.length < 3) return api.nudge(`הסרתם ${gone.length} מתוך 3. חפשו משפטים שמזרזים או גורמים להרגיש שחייבים לקנות.`);
    api.pass("המחיר נותן מידע. האם זו קנייה טובה? את זה עדיין בודקים.");
  };
  return (
    <>
      <div className="bl-ad">
        <h4>גרביים זוהרות לזנב</h4>
        {STRIPS.map((s) => (
          <button key={s.id} type="button" aria-pressed={gone.includes(s.id)} className={gone.includes(s.id) ? "bl-crossed" : ""} onClick={() => toggle(s.id)}>
            <span>{s.text}</span>
            <small>{gone.includes(s.id) ? "החזירו משפט" : "הסירו משפט"}</small>
          </button>
        ))}
      </div>
      <p className="bl-meter" aria-live="polite">הוסרו: <b>{gone.length}</b>/3</p>
      <Btn onClick={check}>בדקו את השלט</Btn>
    </>
  );
}

const CARDS = ["עוצרים לפני שעושים משהו", "לא מוסרים פרטים", "שואלים מבוגר שסומכים עליו"];
export function C52({ api }) {
  const [order, setOrder] = useState([]);
  const add = (c) => { setOrder([...order, c]); api.clear(); };
  const back = () => { setOrder(order.slice(0, -1)); api.clear(); };
  const check = () => {
    if (order.length < 3) return api.nudge(`עוד ${3 - order.length} פעולות לסדר.`);
    if (order.join("|") !== CARDS.join("|")) return api.nudge("הסדר הבטוח: קודם עוצרים, אחר כך שומרים על הפרטים, ובסוף שואלים מבוגר.");
    api.pass("קודם עוצרים. פרטים לא נותנים כדי לקבל מתנה. אם לא בטוחים, שואלים.");
  };
  return (
    <>
      <div className="bl-ad" aria-label="מודעה דמיונית, בלי שדות מילוי">
        <h4>מתנה בשבילך!</h4>
        <p>המודעה מבקשת שם, כתובת ותמונה. זו מודעה מדומה: אין שדות ולא שולחים דבר.</p>
      </div>
      <ol className="bl-sequence" aria-label="סדר הפעולות שלכם">
        {[0, 1, 2].map((i) => <li key={i}>{order[i] ? order[i] : <i>חריץ {i + 1}: ריק</i>}</li>)}
      </ol>
      <div className="bl-token-row">
        {CARDS.filter((c) => !order.includes(c)).map((c) => <button key={c} type="button" onClick={() => add(c)}>{c}</button>)}
      </div>
      <Btn variant="ghost" disabled={!order.length} onClick={back}>הסירו את הפעולה האחרונה</Btn>
      <Btn onClick={check}>בדקו את הסדר</Btn>
    </>
  );
}
