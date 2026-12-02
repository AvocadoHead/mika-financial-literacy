// רכיבי UI משותפים - מיקה הסנאית
import React, { useId } from "react";
import { motion } from "framer-motion";
import { useVoice } from "./audio.jsx";

export const money = (n) => Number(n.toFixed(2)).toLocaleString("he-IL");

export function Btn({ children, onClick, variant = "primary", compact = false, selected = false, disabled = false, type = "button", className = "" }) {
  return (
    <motion.button
      type={type}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      className={`mk-btn mk-btn-${variant}${compact ? " mk-btn-compact" : ""}${selected ? " mk-selected" : ""} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}

// מונה: שם לפי החפץ ("חבילות קטנות"), כפתורים לפי הפעולה ("הוסיפו חבילה קטנה").
// noun = שם החפץ ביחיד לכפתורים, למשל "חבילה קטנה"; אם חסר, משתמשים בתווית.
export function Counter({ label, noun, value, onChange, min = 0, max = 100, step = 1 }) {
  const what = noun || label;
  return (
    <div className="mk-counter" role="group" aria-label={label}>
      <button type="button" aria-label={`הוציאו: ${what}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}><span aria-hidden="true">−</span></button>
      <b role="status" aria-label={`${label}: ${money(value)}`}>{money(value)}</b>
      <button type="button" aria-label={`הוסיפו: ${what}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}><span aria-hidden="true">+</span></button>
    </div>
  );
}

export function NutPile({ n, max = 20 }) {
  const count = Math.min(Math.max(0, Math.round(n)), max);
  return (
    <div className="mk-nuts" aria-label={`${money(n)} אגוזי משחק`}>
      {Array.from({ length: count }, (_, i) => (
        <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 20, delay: i * 0.015 }}>🌰</motion.span>
      ))}
      {n > max && <b>… {money(n)} בסך הכול</b>}
    </div>
  );
}

const ICONS = {
  "מים": "💧", "מעיל חם": "🧥", "פסל אגוז": "🌰", "כובע נוסף": "🧢",
  "סרט": "🎬", "משחק": "🎲", "מחברת": "📓", "גינה": "🌱", "טלסקופ": "🔭",
};
export function ItemIcon({ kind }) {
  return <span className="mk-item-icon" role="img" aria-hidden="true">{ICONS[kind] || "🌰"}</span>;
}

// פקד הקראה. כל פקד מזהה את עצמו: רק הפקד שהפעיל קטע משנה מצב.
// ״השמעת השאלה״ מתחיל מיד · בזמן ניגון ״עצירת הקריינות״ · אחר כך ״השמעה חוזרת״.
export function HearAll({ label = "השמעת השאלה", clips = [] }) {
  const { playSeq, stop, playing, owner } = useVoice();
  const id = useId();
  if (!clips.length) return null;
  const mine = owner === id;
  const active = mine && playing;
  const text = active ? "עצירת הקריינות" : mine ? "השמעה חוזרת" : label;
  return (
    <Btn variant="secondary" compact selected={active} onClick={() => (active ? stop() : playSeq(clips, id))}>
      <span aria-hidden="true">{active ? "■" : mine ? "↻" : "▶"}</span> {text}
    </Btn>
  );
}

export function Chip({ children }) {
  return <span className="mk-chip">{children}</span>;
}
