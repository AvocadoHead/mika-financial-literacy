// שיעור 2: אתגרים 2.1 ו-2.2. מספרי המשחק החי: קטנה 3 ב-12, ענקית 10 ב-30.
import React, { useState } from "react";
import { Btn, Counter, NutPile, ItemIcon, money } from "../ui.jsx";
import { RoundBanner } from "./frame.jsx";
import { challengeCopy } from "../content/challengeCopy.js";

// 2.1 מחלקים את המחיר, שני סבבים: 12 ל-3 מחברות, אחר כך 25 ל-5.
export function C21({ api }) {
  const copy = challengeCopy["2.1"];
  const [round, setRound] = useState(1);
  const total = round === 1 ? 12 : 25;
  const n = round === 1 ? 3 : 5;
  const [dist, setDist] = useState(Array(3).fill(1));
  const [results, setResults] = useState([]);
  const used = dist.reduce((a, b) => a + b, 0);
  const left = total - used;

  const set = (i, v) => { setDist(dist.map((x, j) => (j === i ? v : x))); api.clear(); };
  const check = () => {
    if (left > 0) return api.nudge(`נשארו ${left} אגוזים לחלוקה.`);
    const first = dist[0];
    const uneven = dist.map((v, i) => (v !== first ? i + 1 : 0)).filter(Boolean);
    if (uneven.length) return api.nudge(`הקבוצות עדיין לא שוות. בדקו את מחברת ${[1, ...uneven].filter((x, i, a) => a.indexOf(x) === i).join(" ומחברת ")}.`);
    const done = [...results, first];
    setResults(done);
    if (round === 1) {
      return api.step(`ארבעה אגוזים לכל מחברת בחבילה הקטנה: 12 חלקי 3.`, {
        label: "לסבב עם 5 מחברות",
        onClick: () => { setRound(2); setDist(Array(5).fill(1)); api.clear(); },
      });
    }
    api.pass("כאן דווקא החבילה הקטנה זולה יותר לכל מחברת: 4 מול 5.");
  };

  return (
    <>
      <RoundBanner api={api} round={round} changed="עכשיו יש 5 מחברות ו־25 אגוזים." summary={results[0] ? `בסבב הראשון: ${results[0]} אגוזים לכל מחברת.` : ""} />
      <div className="bl-meter" aria-live="polite">נשארו לחלוקה: <b>{left}</b> מתוך {total}</div>
      <div className="bl-jar-grid">
        {dist.map((v, i) => (
          <div className="bl-jar" key={`${round}-${i}`}>
            <span><ItemIcon kind="מחברת" /> מחברת {i + 1}</span>
            <NutPile n={v} />
            <Counter label={`אגוזים למחברת ${i + 1}`} noun={`אגוז למחברת ${i + 1}`} value={v} min={0} max={v + left} onChange={(x) => set(i, x)} />
          </div>
        ))}
      </div>
      <Btn onClick={check}>בדקו את החלוקה</Btn>
      {results.length > 0 && (
        <div className="bl-cards2">
          {results.map((r, i) => (
            <div className="bl-card2" key={i}><b>{i === 0 ? "חבילה קטנה" : "חבילה של 5"}</b><span>{r} אגוזים למחברת</span></div>
          ))}
        </div>
      )}
    </>
  );
}

const SMALL = { qty: 3, cost: 12 };
const BIG = { qty: 10, cost: 30 };
const NEED = 6;

// 2.2 צריכים שש מחברות. שתי הזמנות נשמרות כקבלות: שתי קטנות מול ענקית אחת.
export function C22({ api }) {
  const [small, setSmall] = useState(0);
  const [big, setBig] = useState(0);
  const [receipts, setReceipts] = useState({ small: null, big: null });
  const [compare, setCompare] = useState(false);
  const [a1, setA1] = useState("");
  const [a2, setA2] = useState("");
  const qty = small * SMALL.qty + big * BIG.qty;
  const cost = small * SMALL.cost + big * BIG.cost;

  const receiptOf = (s, b) => {
    const q = s * SMALL.qty + b * BIG.qty, c = s * SMALL.cost + b * BIG.cost;
    return { s, b, qty: q, cost: c, per: c / q, spare: Math.max(0, q - NEED) };
  };

  const save = () => {
    api.clear();
    if (qty < NEED) return api.nudge(`יש לכם ${qty}. צריכים לפחות שש.`);
    const onlyBig = small === 0 && big > 0, onlySmall = big === 0 && small > 0;
    if (onlyBig && big === 1) {
      setReceipts((r) => ({ ...r, big: receiptOf(0, 1) }));
      return api.nudge(receipts.small ? "קבלה של חבילה ענקית נשמרה. עכשיו אפשר להשוות." : "בדקתם את החבילה הענקית. עכשיו נסו שתי קטנות.");
    }
    if (onlySmall && small === 2) {
      setReceipts((r) => ({ ...r, small: receiptOf(2, 0) }));
      return api.nudge(receipts.big ? "קבלה של שתי חבילות קטנות נשמרה. עכשיו אפשר להשוות." : "בדקתם שתי חבילות קטנות. עכשיו נסו חבילה ענקית אחת.");
    }
    if (onlyBig) return api.nudge("שתי חבילות ענקיות הן עוד ענקיות, ולא השוואה. נסו חבילה ענקית אחת, ושתי חבילות קטנות.");
    api.nudge(onlySmall ? "להשוואה נדרשות בדיוק שתי חבילות קטנות." : "ערבוב של קטנות וענקיות לא נשמר להשוואה. נסו שתי קטנות, ואחר כך ענקית אחת.");
  };

  const both = receipts.small && receipts.big;
  const answer = () => {
    if (!a1 || !a2) return api.nudge("ענו על שתי השאלות הקצרות.");
    if (a1 !== "big") return api.nudge("הסתכלו על המחיר למחברת: 4 בקטנה, 3 בענקית. איפה כל מחברת זולה יותר?");
    if (a2 !== "small") return api.nudge("הסתכלו על הסכום לתשלום: 24 לשתי קטנות, 30 לענקית. מה עולה פחות כדי להשיג לפחות שש?");
    api.pass("ענקית זולה יותר למחברת; שתי קטנות עולות פחות בקופה.");
  };

  const Receipt = ({ r, title }) => (
    <div className="bl-card2" role="group" aria-label={`קבלה: ${title}`}>
      <b>{title}</b>
      <span>{r.qty} מחברות</span>
      <span>מחיר למחברת: {money(r.per)}</span>
      <span>סכום לתשלום: {r.cost}</span>
      <span>{r.spare ? `${r.spare} מחברות מיותרות כרגע` : "בלי עודף"}</span>
    </div>
  );

  return (
    <>
      <p className="bl-smallprint">חבילה קטנה: 3 מחברות ב־12, כלומר 4 למחברת. חבילה ענקית: 10 ב־30, כלומר 3 למחברת.</p>
      <Counter label="חבילות קטנות" noun="חבילה קטנה" value={small} max={4} onChange={(v) => { setSmall(v); api.clear(); }} />
      <Counter label="חבילות ענקיות" noun="חבילה ענקית" value={big} max={2} onChange={(v) => { setBig(v); api.clear(); }} />
      <div className="bl-result" aria-live="polite">
        <b>{qty} מחברות · סכום לתשלום: {cost} אגוזים</b>
        <p>{qty < NEED ? `חסרות עוד ${NEED - qty}.` : `מספיק לשש${qty > NEED ? `, ${qty - NEED} מיותרות כרגע` : ""}.`}</p>
      </div>
      <Btn variant="secondary" onClick={save}>שמרו הזמנה כקבלה</Btn>
      <div className="bl-cards2">
        {receipts.small && <Receipt r={receipts.small} title="קבלה: שתי חבילות קטנות" />}
        {receipts.big && <Receipt r={receipts.big} title="קבלה: חבילה ענקית אחת" />}
      </div>
      <Btn disabled={!both || compare} onClick={() => { setCompare(true); api.clear(); }}>השוו קבלות</Btn>
      {!both && <p className="bl-smallprint">שמרו שתי קבלות כדי להשוות: שתי חבילות קטנות וחבילה ענקית אחת.</p>}
      {compare && (
        <div className="bl-questions">
          <fieldset>
            <legend>איפה כל מחברת זולה יותר?</legend>
            <button type="button" aria-pressed={a1 === "small"} className={a1 === "small" ? "bl-selected" : ""} onClick={() => setA1("small")}>בחבילה קטנה</button>
            <button type="button" aria-pressed={a1 === "big"} className={a1 === "big" ? "bl-selected" : ""} onClick={() => setA1("big")}>בחבילה ענקית</button>
          </fieldset>
          <fieldset>
            <legend>מה עולה פחות כדי להשיג לפחות שש?</legend>
            <button type="button" aria-pressed={a2 === "small"} className={a2 === "small" ? "bl-selected" : ""} onClick={() => setA2("small")}>שתי חבילות קטנות</button>
            <button type="button" aria-pressed={a2 === "big"} className={a2 === "big" ? "bl-selected" : ""} onClick={() => setA2("big")}>חבילה ענקית אחת</button>
          </fieldset>
          <Btn onClick={answer}>בדקו את התשובות</Btn>
        </div>
      )}
    </>
  );
}
