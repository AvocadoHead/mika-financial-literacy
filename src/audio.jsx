// מערכת הקול של מיקה - ניגון הקלטות קיימות, תור רציף, בלי אנליטיקס
import React, { createContext, useContext, useRef, useState, useCallback, useEffect } from "react";

const FEEDBACK = ["welcome","intro01","intro02","intro03","intro04","intro05","intro06","intro07","intro08","intro09","intro10","intro11","intro12","success","retry","discovery","pause","safe","changed","complete","finale"];
const fbUrl = (name) => `audio/${name}.mp3`;
const narrUrl = (logical) => `audio/narr/${logical}.mp3`;

const VoiceCtx = createContext(null);

export function VoiceProvider({ children }) {
  // enabled = תגובות קוליות אוטומטיות (הצלחה/ניסיון חוזר). כבוי כברירת מחדל.
  // הקראת שאלה וסיפור היא פעולה מפורשת של הילד דרך HearAll ואינה תלויה בכך.
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [owner, setOwner] = useState(null);
  const [guide, setGuide] = useState("");
  const [mood, setMoodState] = useState("idle");
  const moodTimer = useRef(null);
  const onMood = useCallback((m) => {
    if (moodTimer.current) window.clearTimeout(moodTimer.current);
    setMoodState(m);
    if (m !== "idle") moodTimer.current = window.setTimeout(() => setMoodState("idle"), 2800);
  }, []);

  const audioRef = useRef(null);
  const genRef = useRef(0);        // כל עצירה/התחלה מקדמת את הדור ומבטלת כל מה שממתין
  const finishRef = useRef(null);  // מסיים הבטחה של קטע שמנגן כדי שהתור לא יתקע

  const stop = useCallback(() => {
    genRef.current += 1;
    const a = audioRef.current;
    audioRef.current = null;
    if (a) {
      a.onended = null; a.onerror = null;
      try { a.pause(); a.currentTime = 0; } catch (e) {}
    }
    if (finishRef.current) { const f = finishRef.current; finishRef.current = null; f(); }
    setPlaying(false);
  }, []);

  const playOne = useCallback((url, gen) => new Promise((resolve) => {
    if (gen !== genRef.current) return resolve();
    const a = new Audio(url);
    audioRef.current = a;
    let settled = false;
    const done = () => { if (settled) return; settled = true; if (finishRef.current === done) finishRef.current = null; resolve(); };
    finishRef.current = done;
    a.onended = done;
    a.onerror = done;
    a.play().then(() => { if (gen === genRef.current) setPlaying(true); }).catch(done);
  }), []);

  // ניגון מפורש. owner = מזהה הפקד שהפעיל, כדי שרק הוא ישנה מצב.
  const playSeq = useCallback((clips, who = null) => {
    stop();
    const gen = genRef.current;
    setOwner(who);
    return (async () => {
      for (const c of clips) {
        if (gen !== genRef.current) return;
        await playOne(FEEDBACK.includes(c) ? fbUrl(c) : narrUrl(c), gen);
      }
      if (gen === genRef.current) setPlaying(false);
    })();
  }, [stop, playOne]);

  const playFeedback = useCallback((name, who = null) => {
    stop();
    const gen = genRef.current;
    setOwner(who);
    return playOne(fbUrl(name), gen).then(() => { if (gen === genRef.current) setPlaying(false); });
  }, [stop, playOne]);

  // תגובה קולית אוטומטית: רק כשהמתג פעיל.
  const say = useCallback((name, m) => {
    if (m) onMood(m);
    if (enabled) playFeedback(name, "reaction");
  }, [enabled, playFeedback, onMood]);

  // פעולה מפורשת של הילד (כפתור): מנגן תמיד.
  const sayNow = useCallback((name, m) => {
    if (m) onMood(m);
    playFeedback(name, "explicit");
  }, [playFeedback, onMood]);

  const react = useCallback((text, clip = "success", m = "happy") => {
    onMood(m);
    if (clip) say(clip);
  }, [say, onMood]);

  const read = useCallback((logical, m, who = "read") => {
    if (m) onMood(m);
    playSeq([logical], who);
  }, [playSeq, onMood]);

  const toggle = useCallback(() => {
    setEnabled((v) => { if (v) stop(); return !v; });
  }, [stop]);

  useEffect(() => () => { genRef.current += 1; }, []);

  const value = { mood, setMood: onMood, enabled, playing, owner, guide, setGuide, say, sayNow, react, read, stop, playSeq, toggle };
  return <VoiceCtx.Provider value={value}>{children}</VoiceCtx.Provider>;
}

export function useVoice() {
  const v = useContext(VoiceCtx);
  return { ...v, guide: v.setGuide, guideText: v.guide };
}
