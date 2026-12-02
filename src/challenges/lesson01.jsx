// שיעור 1: אתגרים 1.1 ו-1.2
import React, { useState } from "react";
import { Btn, ItemIcon, NutPile } from "../ui.jsx";
import { RoundBanner } from "./frame.jsx";
import { challengeCopy } from "../content/challengeCopy.js";

const ITEMS = ["מים", "מעיל חם", "כובע נוסף", "פסל אגוז"];

// 1.1 חם, ואחר כך קר. ביום הקר המים כבר בתיק ולא נדרשת פעולה נוספת עליהם.
export function C11({ api }) {
  const copy = challengeCopy["1.1"];
  const [round, setRound] = useState(1);
  const [pick, setPick] = useState({});
  const cold = round === 2;
  const rows = cold ? ITEMS.filter((i) => i !== "מים") : ITEMS;
  const need = cold ? "מעיל חם" : "מים";
  const inBag = cold ? ["מים", ...rows.filter((i) => pick[i] === "in")] : rows.filter((i) => pick[i] === "in");

  const choose = (item, v) => { setPick({ ...pick, [item]: v }); api.clear(); };
  const check = () => {
    const missing = rows.find((i) => !pick[i]);
    if (missing) return api.nudge(`עוד לא החלטתם לגבי ${missing}.`);
    const wrong = rows.some((i) => pick[i] !== (i === need ? "in" : "out"));
    if (wrong) {
      return api.nudge(cold
        ? "ביום הקר המים כבר בתיק. המעיל החם הוא מה שחסר עכשיו, ושאר החפצים יכולים לחכות."
        : "ביום החם המים עוזרים. שאר החפצים יכולים להישאר בבית היום. אפשר לשנות כל בחירה.");
    }
    if (!cold) {
      return api.step("ביום החם המים עזרו. מה שצריך משתנה עם הסיפור.", {
        label: "לסבב הקר",
        onClick: () => { setRound(2); setPick({}); api.clear(); },
      });
    }
    api.pass("ביום החם המים עזרו. ביום הקר המעיל עוזר. מה שצריך משתנה עם הסיפור.");
  };

  return (
    <>
      <RoundBanner api={api} round={round} changed="עכשיו קר, והמים כבר בתיק." summary="ביום החם נכנסו לתיק המים." />
      <div className="bl-bag" aria-live="polite">
        <b>בתיק עכשיו:</b>
        <ul>
          {inBag.length === 0 && <li className="bl-bag-empty">התיק ריק</li>}
          {inBag.map((i) => (
            <li key={i}><ItemIcon kind={i} />{i}{cold && i === "מים" && <small> (כבר כאן)</small>}</li>
          ))}
        </ul>
      </div>
      {rows.map((item) => (
        <div className="bl-sort-row" key={item}>
          <b><ItemIcon kind={item} />{item}</b>
          <div>
            <button type="button" className={pick[item] === "in" ? "bl-selected" : ""} aria-pressed={pick[item] === "in"} onClick={() => choose(item, "in")}>לתיק<span className="bl-sr"> : {item}</span></button>
            <button type="button" className={pick[item] === "out" ? "bl-selected" : ""} aria-pressed={pick[item] === "out"} onClick={() => choose(item, "out")}>נשאר בבית<span className="bl-sr"> : {item}</span></button>
          </div>
        </div>
      ))}
      <Btn onClick={check}>{cold ? "בדקו את התיק הקר" : "בדקו את התיק"}</Btn>
    </>
  );
}

// 1.2 עשרה אגוזים, בילוי אחד. אחרי בחירה הקופה ריקה והקלף השני מחכה. אחר כך מנסים את השני.
export function C12({ api }) {
  const [tried, setTried] = useState([]);
  const [pick, setPick] = useState("");
  const other = (s) => (s === "סרט" ? "משחק" : "סרט");
  const choose = (s) => {
    if (pick) return;
    const next = [...new Set([...tried, s])];
    setPick(s);
    setTried(next);
    if (next.length < 2) {
      api.step(`בחרתם ${s}; הפעם ${other(s)} מחכה. נסו עכשיו את החלופה.`, {
        label: "מנסים מחדש עם עשרה אגוזים",
        onClick: () => { setPick(""); api.clear(); },
      });
    } else {
      api.pass("שניהם היו בחירות טובות. בכל פעם נשאר משהו לפעם אחרת.");
    }
  };
  const roundNo = pick ? tried.length : tried.length + 1;
  return (
    <>
      <RoundBanner api={api} round={roundNo} changed="מנסים מחדש עם עשרה אגוזים: עכשיו הבילוי השני." summary={tried[0] ? `בסבב הראשון בחרתם ${tried[0]}.` : ""} />
      <div className="bl-pocket" aria-live="polite">
        <b>בכיס: {pick ? 0 : 10} אגוזים</b>
        <NutPile n={pick ? 0 : 10} max={10} />
      </div>
      <div className="bl-choice-grid">
        {["סרט", "משחק"].map((s) => (
          <button key={s} type="button" disabled={!!pick} aria-pressed={pick === s} className={pick === s ? "bl-selected" : ""} onClick={() => choose(s)}>
            <ItemIcon kind={s} />
            <b>{s}</b>
            <small>10 אגוזים</small>
            {pick && pick !== s && <small className="bl-waiting">מחכה לפעם אחרת</small>}
            {pick === s && <small>נבחר</small>}
          </button>
        ))}
      </div>
    </>
  );
}
