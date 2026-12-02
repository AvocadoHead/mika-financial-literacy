// מיקה הסנאית - דיוקן הדמות.
// משבצות איור: ארבע תנוחות מ-src/assets/mika-{idle,happy,thinking,talking}.png
// ודיוקן עגול mika-avatar.png למפת היער. איור סופי של אייל מחליף את הקבצים באותם שמות.
import React from "react";
import { useVoice } from "../audio.jsx";
import idleUrl from "../assets/mika-idle.png";
import happyUrl from "../assets/mika-happy.png";
import thinkingUrl from "../assets/mika-thinking.png";
import talkingUrl from "../assets/mika-talking.png";

const PORTRAITS = { idle: idleUrl, happy: happyUrl, thinking: thinkingUrl, talking: talkingUrl };

export function Mika({ mood = "idle", size = 120 }) {
  return (
    <div className={`mk-mika mk-mika--${mood}`} style={{ width: size, height: size }} aria-label="מיקה הסנאית" role="img">
      <img className="mk-mika-img" src={PORTRAITS[mood] || idleUrl} alt="" width={size} height={size} />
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
