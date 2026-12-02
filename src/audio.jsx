// מערכת הקול של מיקה - ניגון הקלטות קיימות, תור רציף, בלי אנליטיקס
import React, { createContext, useContext, useRef, useState, useCallback, useEffect } from "react";

const FEEDBACK = ["welcome","intro01","intro02","intro03","intro04","intro05","intro06","intro07","intro08","intro09","intro10","intro11","intro12","success","retry","discovery","pause","safe","changed","complete","finale"];
const fbUrl = (name) => `audio/${name}.mp3`;
const narrUrl = (logical) => `audio/narr/${logical}.mp3`;

const VoiceCtx = createContext(null);

export function VoiceProvider({ children }) {
  const [mood, setMoodState] = useState("idle");
  const moodTimer = useRef(null);
  const onMood = useCallback((m) => {
    if (moodTimer.current) window.clearTimeout(moodTimer.current);
    setMoodState(m);
    if (m !== "idle") moodTimer.current = window.setTimeout(() => setMoodState("idle"), 2800);
  }, []);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [guide, setGuide] = useState("");
  const audioRef = useRef(null);
  const queueRef = useRef(Promise.resolve());

  const stop = useCallback(() => {
    if (audioRef.current) { try { audioRef.current.pause(); audioRef.current.currentTime = 0; } catch (e) {} }
    queueRef.current = Promise.resolve();
    setPlaying(false);
  }, []);

  const playOne = useCallback((url) => new Promise((resolve) => {
    const a = new Audio(url);
    audioRef.current = a;
    a.onended = resolve;
    a.onerror = resolve;
    a.play().then(() => setPlaying(true)).catch(resolve);
  }), []);

  const playSeq = useCallback((clips) => {
    if (!enabled) return Promise.resolve();
    stop();
    queueRef.current = (async () => {
      for (const c of clips) { await playOne(narrUrl(c)); }
      setPlaying(false);
    })();
    return queueRef.current;
  }, [enabled, stop, playOne]);

  const say = useCallback((name, mood) => {
    if (mood && onMood) onMood(mood);
    if (!enabled) return;
    stop();
    queueRef.current = playOne(fbUrl(name)).then(() => setPlaying(false));
  }, [enabled, stop, playOne, onMood]);

  const react = useCallback((text, clip = "success", mood = "happy") => {
    if (onMood) onMood(mood);
    if (clip) say(clip);
  }, [say, onMood]);

  const read = useCallback((logical, mood) => {
    if (mood && onMood) onMood(mood);
    if (!enabled) return;
    stop();
    queueRef.current = playOne(narrUrl(logical)).then(() => setPlaying(false));
  }, [enabled, stop, playOne, onMood]);

  const toggle = useCallback(() => {
    setEnabled((v) => { if (v) stop(); return !v; });
  }, [stop]);

  const value = { mood, setMood: onMood, enabled, playing, guide, setGuide: setGuide, guide2: guide, say, react, read, stop, playSeq, toggle, guideSet: setGuide };
  return <VoiceCtx.Provider value={value}>{children}</VoiceCtx.Provider>;
}

export function useVoice() {
  const v = useContext(VoiceCtx);
  // שמירה על תאימות לשמות מהאפליקציה המקורית
  return { ...v, guide: v.setGuide, guideText: v.guide };
}
