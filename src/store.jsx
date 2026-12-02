// התקדמות מקומית בלבד - localStorage, בלי שרת, בלי אנליטיקס
import React, { createContext, useContext, useEffect, useState } from "react";

const KEY = "mika-progress-v1";
const empty = { challenges: [], missions: [], done: [], journal: {}, feelings: {} };

const StoreCtx = createContext(null);

export function CourseProvider({ children }) {
  const [p, setP] = useState(empty);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setP({ ...empty, ...JSON.parse(raw) });
    } catch (e) {}
    setReady(true);
  }, []);
  const update = (next) => {
    setP(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
  };
  const reset = () => { update(empty); };
  return <StoreCtx.Provider value={{ p, update, ready, reset }}>{children}</StoreCtx.Provider>;
}

export function useCourse() { return useContext(StoreCtx); }
