// שיעור 11: אותם 100, מחיר 10 ואז 20. 11.2: שני תיקי נתונים, בלי מדד רשמי.
import React, { useState } from "react";
import { Btn, Counter } from "../ui.jsx";
import { RoundBanner } from "./frame.jsx";

export function C111({ api }) {
  const [round, setRound] = useState(1);
  const price = round === 1 ? 10 : 20;
  const [n, setN] = useState(0);
  const cost = n * price;
  const check = () => {
    if (cost > 100) return api.nudge(`הסל עולה ${cost}, יותר מ־100. הוציאו מחברת ובדקו שוב.`);
    if (100 - cost >= price) return api.nudge("נשאר מספיק לעוד מחברת. רוצים להוסיף אחת?");
    if (round === 1) {
      return api.step("מילאתם סל של 10. נראה מה יקרה כשהמחיר יעלה.", {
        label: "לסבב עם מחיר 20",
        onClick: () => { setRound(2); setN(0); api.clear(); },
      });
    }
    api.pass("עם אותם 100 קנינו קודם 10 מחברות ועכשיו 5. זה שינוי בכוח הקנייה. לא חייבים להוציא הכול בחיים.");
  };
  return (
    <>
      <RoundBanner api={api} round={round} changed="מחיר המחברת עלה מ־10 ל־20. הקופה שוב מתחילה ב־100." summary="בסבב הראשון: 10 מחברות במחיר 10." />
      <div className="bl-receipt">
        <div><span>בתחילת הסבב</span><b>100</b></div>
        <div><span>מחיר מחברת</span><b>{price}</b></div>
        <div><span>בסל</span><b>{n}</b></div>
        <div><span>נשאר</span><b>{100 - cost}</b></div>
      </div>
      <Counter label="מחברות בסל" noun="מחברת" value={n} min={0} max={Math.floor(100 / price) + 3} onChange={(v) => { setN(v); api.clear(); }} />
      <Btn onClick={check}>בדקו את הסל</Btn>
    </>
  );
}

const FILES = [
  {
    show: <p>צעצוע: 10 → 15. מחברות ופירות: המחיר לא השתנה.</p>,
    opts: [["צעצוע אחד התייקר", true], ["כל המחירים עלו", false]],
    bad: "בדקו גם את המחברות והפירות. המחיר שלהם לא השתנה.",
    good: "התייקר צעצוע אחד. אי אפשר להסיק מזה מה קרה לכל המחירים.",
  },
  {
    show: (<>
      <p className="bl-label">דוגמה, לא מדידה אמיתית: סל דמיוני של מחירים רבים לאורך שנה, בממוצע.</p>
      <div className="bl-bar" aria-label="הממוצע עלה לאורך השנה">{["רבעון 1", "רבעון 2", "רבעון 3", "רבעון 4"].map((q, i) => <span key={q} style={{ flex: i + 2 }}>{q}</span>)}</div>
    </>),
    opts: [["מחירים רבים בסל עלו בממוצע לאורך השנה", true], ["כל פריט התייקר בכל חודש", false]],
    bad: "ממוצע לא אומר שכל פריט התייקר בכל חודש.",
    good: "בדקתם מחירים רבים לאורך זמן. ככה מתחילים להבין אינפלציה; דוגמה דמיונית אינה מדידה.",
  },
];
export function C112({ api }) {
  const [f, setF] = useState(0);
  const F = FILES[f];
  const pick = (ok) => {
    if (!ok) return api.nudge(F.bad);
    if (f === 0) return api.step(F.good, { label: "לתיק השני", onClick: () => { setF(1); api.clear(); } });
    api.pass(F.good);
  };
  return (
    <>
      <h4 data-round>תיק נתונים {f + 1} מתוך 2</h4>
      {F.show}
      <fieldset className="bl-choice" key={f}>
        <legend>איזו כותרת אומרת רק מה שהנתונים מראים?</legend>
        {F.opts.map(([t, ok]) => <Btn key={t} variant="secondary" onClick={() => pick(ok)}>{t}</Btn>)}
      </fieldset>
    </>
  );
}
