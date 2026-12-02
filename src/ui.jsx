// רכיבי UI משותפים - מיקה הסנאית
import React from "react";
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

export function Counter({ label, value, onChange, min = 0, max = 100, step = 1 }) {
  return (
    <div className="mk-counter" aria-label={label}>
      <button type="button" aria-label={`הורדה ב${step}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}>−</button>
      <b>{money(value)}</b>
      <button type="button" aria-label={`הוספה של ${step}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}>+</button>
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

export function HearAll({ label = "האזנה", clips = [], root }) {
  const { enabled, playSeq, stop, playing, toggle } = useVoice();
  if (!clips.length) return null;
  if (!enabled) {
    return <Btn variant="ghost" compact onClick={toggle}>מפעילים קול כדי לשמוע</Btn>;
  }
  return (
    <Btn variant="secondary" compact onClick={() => (playing ? stop() : playSeq(clips))}>
      {playing ? "עוצרים" : `▶ ${label}`}
    </Btn>
  );
}

export function Chip({ children }) {
  return <span className="mk-chip">{children}</span>;
}
