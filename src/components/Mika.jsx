// מיקה הסנאית - דמות מונפשת (SVG עם Framer Motion).
// איור חלופי: אם קיים /img/mika.png (איור של אייל) אפשר להחליף את ה-SVG בו.
import React from "react";
import { motion } from "framer-motion";

const bounce = {
  idle: { y: [0, -4, 0], transition: { repeat: Infinity, duration: 2.6, ease: "easeInOut" } },
  happy: { y: [0, -18, 0], rotate: [0, -6, 6, 0], transition: { duration: 0.9, repeat: 2 } },
  thinking: { rotate: [0, 4, 0], transition: { repeat: Infinity, duration: 3.2, ease: "easeInOut" } },
  talking: { y: [0, -6, 0], transition: { repeat: Infinity, duration: 0.6, ease: "easeInOut" } },
};

export function Mika({ mood = "idle", size = 120 }) {
  const talking = mood === "talking";
  return (
    <motion.div
      className="mk-mika"
      style={{ width: size, height: size }}
      variants={bounce}
      animate={mood}
      aria-label="מיקה הסנאית"
      role="img"
    >
      <svg viewBox="0 0 120 120" width={size} height={size}>
        {/* זנב */}
        <motion.path
          d="M86 88 C 112 84 116 52 96 40 C 108 52 104 72 88 76 Z"
          fill="#b06a32"
          animate={{ rotate: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          style={{ originX: "86px", originY: "80px" }}
        />
        {/* גוף */}
        <ellipse cx="62" cy="84" rx="26" ry="24" fill="#c97e3f" />
        <ellipse cx="60" cy="90" rx="15" ry="13" fill="#efd9b8" />
        {/* ראש */}
        <circle cx="58" cy="46" r="22" fill="#c97e3f" />
        {/* אוזניים עם קצוות */}
        <path d="M42 32 L38 14 L52 26 Z" fill="#c97e3f" />
        <path d="M72 30 L80 12 L84 30 Z" fill="#c97e3f" />
        <path d="M44 28 L41 18 L50 25 Z" fill="#efd9b8" />
        <path d="M73 26 L78 16 L81 27 Z" fill="#efd9b8" />
        {/* לחי */}
        <circle cx="46" cy="54" r="6" fill="#e8a37c" opacity="0.65" />
        {/* עין */}
        {mood === "happy" ? (
          <path d="M60 44 q 5 -6 10 0" stroke="#3a2a1a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        ) : (
          <motion.g animate={{ scaleY: [1, 1, 0.1, 1, 1] }} transition={{ repeat: Infinity, duration: 4.2, times: [0, 0.9, 0.95, 1, 1] }} style={{ originX: "64px", originY: "44px" }}>
            <circle cx="64" cy="44" r="4.6" fill="#3a2a1a" />
            <circle cx="65.6" cy="42.4" r="1.5" fill="#fff" />
          </motion.g>
        )}
        {/* אף ופה */}
        <circle cx="42" cy="48" r="3" fill="#3a2a1a" />
        {talking ? (
          <motion.ellipse cx="50" cy="56" rx="4" ry="3" fill="#3a2a1a"
            animate={{ ry: [1, 4, 1], rx: [3, 4.5, 3] }} transition={{ repeat: Infinity, duration: 0.4 }} />
        ) : mood === "happy" ? (
          <path d="M46 55 q 6 6 12 1" stroke="#3a2a1a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        ) : mood === "thinking" ? (
          <path d="M47 57 q 5 -2 10 0" stroke="#3a2a1a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M47 55 q 5 4 10 0" stroke="#3a2a1a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        )}
        {/* שיניים */}
        <rect x="50" y="55" width="3.4" height="4.6" rx="1" fill="#fff" stroke="#3a2a1a" strokeWidth="0.8" />
        {/* אגוז בידיים */}
        <motion.g animate={mood === "happy" ? { rotate: [0, -12, 12, 0] } : {}} transition={{ duration: 0.8 }}>
          <ellipse cx="62" cy="82" rx="7" ry="8.4" fill="#8a5a2b" />
          <path d="M55.5 76 q 6.5 -6 13 0 l -1.6 3.4 q -4.9 -3 -9.8 0 Z" fill="#5d3d1e" />
          <circle cx="62" cy="72.4" r="1.6" fill="#5d3d1e" />
        </motion.g>
        {/* רגליים */}
        <ellipse cx="50" cy="106" rx="7" ry="4" fill="#8a5a2b" />
        <ellipse cx="72" cy="106" rx="7" ry="4" fill="#8a5a2b" />
      </svg>
    </motion.div>
  );
}

export function MikaPanel({ mood, text }) {
  const { enabled, toggle, playing, stop } = useVoiceSafe();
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

import { useVoice } from "../audio.jsx";
function useVoiceSafe() { return useVoice(); }
