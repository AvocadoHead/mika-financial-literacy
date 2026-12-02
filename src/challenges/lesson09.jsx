// שיעור 9: 100, 110, 121; מסלול משתנה 100, 110, 88. מספרי משחק, לא תחזית.
import React, { useState } from "react";
import { Btn, Counter } from "../ui.jsx";

const fmt = (n) => n.toLocaleString("he-IL", { maximumFractionDigits: 2 });

export function C91({ api }) {
  const [year, setYear] = useState(0);
  const [add, setAdd] = useState(0);
  const vals = [100, 110, 121];
  const check = () => {
    if (year < 2) return api.nudge("העבירו שנתיים לפני שבונים את התוספת.");
    if (add !== 11) return api.nudge("התחילו מ־110: עשירית מה־100 היא 10. כמה נותנים לנו עוד 10 אגוזים?");
    api.pass("הוספתם 11: עשרה מהסכום המקורי ועוד אחד מהתוספת הקודמת. זה נקרא ריבית דריבית.");
  };
  return (
    <>
      <ol className="bl-axis" aria-label="הסכום בכל שנה">
        {vals.slice(0, year + 1).map((v, i) => <li key={i}>שנה {i}: <b>{year === 2 && i === 2 ? "121" : v}</b>{i === 1 ? <small> (100 מקוריים ועוד 10 שנוספו בשנה שעברה)</small> : null}</li>)}
      </ol>
      <p className="bl-bar-note">אם הוספנו תמיד 10: 100, 110, 120</p>
      <Btn variant="secondary" disabled={year >= 2} onClick={() => { setYear(year + 1); api.clear(); }}>העבירו שנה</Btn>
      {year === 2 && (
        <>
          <p className="bl-instruction">כמה צריך להוסיף ל־110 כדי להגיע ל־121?</p>
          <Counter label="התוספת" noun="אגוז לתוספת" value={add} min={0} max={30} onChange={(v) => { setAdd(v); api.clear(); }} />
          <Btn onClick={check}>בדקו את התוספת</Btn>
        </>
      )}
    </>
  );
}

const FIXED = [100, 110, 121, 133.1, 146.41];
const CHG = [100, 110, 88, 92.4, 83.16];
const RATES = ["", "עלייה 10%", "ירידה 20%", "עלייה 5%", "ירידה 10%"];
export function C92({ api }) {
  const [year, setYear] = useState(1);
  const [ans, setAns] = useState("");
  const [solved, setSolved] = useState(false);
  const blocked = year >= 2 && !solved;
  const next = () => { if (blocked) return api.nudge("קודם ענו כמה נשאר אחרי הירידה."); setYear(year + 1); api.clear(); };
  const check = () => {
    if (Number(ans) !== 88) return api.nudge("הירידה היא מתוך 110, לא מתוך 100. נסו להחסיר 22 מ־110.");
    setSolved(true);
    if (year < 4) return api.step("נכון, נשארו 88. עכשיו פתחו את השנים שנשארו.");
    api.pass("שני המסלולים התחילו במאה והסתיימו אחרת. אלה מספרי משחק, לא תחזית.");
  };
  const finish = () => { if (year === 4 && solved) api.pass("שני המסלולים התחילו במאה והסתיימו אחרת. אלה מספרי משחק, לא תחזית."); else api.nudge("פתחו את כל ארבע השנים."); };
  return (
    <>
      <table className="bl-table"><thead><tr><th>שנה</th><th>מסלול קבוע (10% כל שנה)</th><th>מסלול משתנה</th></tr></thead>
        <tbody>{[0, 1, 2, 3, 4].filter((i) => i <= year).map((i) => (
          <tr key={i}><td>{i}{RATES[i] ? <small> · {RATES[i]}</small> : null}</td><td>{fmt(FIXED[i])}</td>
            <td>{i === 2 && !solved ? "?" : fmt(CHG[i])}</td></tr>
        ))}</tbody></table>
      {year >= 2 && !solved && (
        <div className="bl-ask">
          <p className="bl-instruction">היו 110. ירדו 22. כמה נשאר?</p>
          <label>התשובה שלכם <input type="number" inputMode="numeric" value={ans} onChange={(e) => { setAns(e.target.value); api.clear(); }} /></label>
          <div className="bl-actions">
            <Btn variant="ghost" onClick={() => { setAns(String(Math.max(0, (Number(ans) || 110) - 1))); }}>פחות 1</Btn>
            <Btn variant="ghost" onClick={() => { setAns(String((Number(ans) || 0) + 1)); }}>עוד 1</Btn>
          </div>
          <Btn onClick={check}>בדקו את התשובה</Btn>
        </div>
      )}
      {year < 4 && <Btn variant="secondary" disabled={blocked} onClick={next}>פתחו שנה {year + 1}</Btn>}
      {year === 4 && solved && <Btn onClick={finish}>סיימתי להשוות</Btn>}
    </>
  );
}
