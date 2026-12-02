// מיקה הסנאית - דיוקן הדמות.
// משבצת איור: התמונה באה מ-src/assets/mika-avatar.jpg. כשאייל מייצר איור סופי,
// מחליפים את הקובץ באותו שם והדיוקן מתעדכן בכל האפליקציה.
import React from "react";
import { useVoice } from "../audio.jsx";
import avatarUrl from "../assets/mika-avatar.jpg";

export function Mika({ mood = "idle", size = 120 }) {
  return (
    <div className={`mk-mika mk-mika--${mood}`} style={{ width: size, height: size }} aria-label="מיקה הסנאית" role="img">
      <img className="mk-mika-img" src={avatarUrl} alt="" width={size} height={size} />
    </div>
  );
}

export function MikaPanel({ mood, text }) {
  const { enabled, toggle, playing, stop } = useVoice();
  return (
    <div className="mk-panel">
      <Mika mood={playing ? "talking" : mood} size={96} />
      <div className="mk-panel-body">
        <div className="mk-panel-row">
          <b>מיקה</b>
          <button type="button" className="mk-sound" onClick={() => (enabled ? (playing ? (stop(), toggle()) : toggle()) : toggle())} aria-pressed={enabled}>
            {enabled ? "🔊 הקול פעיל" : "🔇 הפעלת קול"}
          </button>
        </div>
        {text ? <p>{text}</p> : <p>שלום! אני מיקה. ביחד נלמד איך לתכנן, לבחור ולחסוך לחורף.</p>}
      </div>
    </div>
  );
}
