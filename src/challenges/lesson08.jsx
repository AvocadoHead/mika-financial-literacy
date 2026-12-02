// שיעור 8: קופה וגינה. טובה +20% בגינה בלבד, קשה -40% בגינה בלבד. אין הסתברויות ידועות.
import React, { useState } from "react";
import { Btn } from "../ui.jsx";

function Split({ api, need }) {
  const [garden, setGarden] = useState(50);
  const [seen, setSeen] = useState({ good: false, hard: false });
  const cash = 100 - garden;
  const good = cash + garden * 1.2;
  const hard = cash + garden * 0.6;
  const move = (d) => {
    setGarden(Math.min(100, Math.max(0, garden + d)));
    setSeen({ good: false, hard: false }); // שינוי החלוקה מאפס את שני החלונות
    api.nudge("החלוקה השתנתה, בדקו שוב.");
  };
  const check = () => {
    if (!seen.good || !seen.hard) {
      return api.nudge(seen.good || seen.hard ? "בדקתם עונה אחת. פתחו גם את העונה השנייה." : "פתחו את העונה הטובה ואת העונה הקשה.");
    }
    if (!need) return api.pass(`בחלוקה שלכם, בעונה טובה היו ${good} ובעונה קשה ${hard}. שתי האפשרויות חשובות; המשחק לא אומר איזו תקרה.`);
    if (hard < 100) return api.nudge(`בעונה הקשה יש ${hard}. חסרים ${100 - hard} לסירה. העבירו עוד אגוזים מהגינה לקופה ופתחו שוב את החלונות.`);
    api.pass("נשארו 100 גם בעונה הקשה. בתרגיל הזה מיקה יכולה לשלם מחר. אלה כללי המשחק, לא המלצה על כסף אמיתי.");
  };
  return (
    <>
      <div className="bl-cards2">
        <div className="bl-card2"><b>בקופה: {cash}</b><span>הקופה לא משתנה</span></div>
        <div className="bl-card2"><b>בגינה: {garden}</b><span>הגינה משתנה</span></div>
      </div>
      {need && <p className="bl-meter">צריך מחר: <b>100</b></p>}
      <div className="bl-actions">
        <Btn variant="secondary" disabled={cash < 10} onClick={() => move(10)}>העבירו 10 לגינה</Btn>
        <Btn variant="secondary" disabled={garden < 10} onClick={() => move(-10)}>החזירו 10 לקופה</Btn>
      </div>
      <div className="bl-cards2">
        <div className="bl-card2">
          <b>עונה טובה: +20% בגינה</b>
          {seen.good ? <span>סך הכול {good}</span> : <Btn variant="secondary" onClick={() => { setSeen({ ...seen, good: true }); api.clear(); }}>פתחו עונה טובה</Btn>}
        </div>
        <div className="bl-card2">
          <b>עונה קשה: −40% בגינה</b>
          {seen.hard ? <span>{need ? `${hard} מתוך 100 הדרושים` : `סך הכול ${hard}`}</span> : <Btn variant="secondary" onClick={() => { setSeen({ ...seen, hard: true }); api.clear(); }}>פתחו עונה קשה</Btn>}
        </div>
      </div>
      <Btn onClick={check}>בדקו את החלוקה</Btn>
    </>
  );
}
export const C81 = ({ api }) => <Split api={api} need={false} />;
export const C82 = ({ api }) => <Split api={api} need />;
