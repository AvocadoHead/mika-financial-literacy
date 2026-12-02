// מסגרת אחידה למסך אתגר.
// סדר במסך צר: "אתגר X מתוך 2" וכותרת → הוראה אחת → המחשה → משוב ליד הפעולה → כפתור המשך אחד.
// טקסט המסך מגיע מ-src/content/challengeCopy.js (נקודת חיבור אחת), והלוגיקה והחישוב כאן ובקבצי השיעורים.
import React, { useEffect, useRef, useState, useCallback } from "react";
import { Btn, HearAll } from "../ui.jsx";
import { useVoice } from "../audio.jsx";
import { challengeCopy } from "../content/challengeCopy.js";

export function useChallengeApi(copyKey, setRound) {
  const { react } = useVoice();
  const [fb, setFb] = useState(null); // { kind: "nudge" | "step" | "pass", text, action? }
  const api = {
    setRound: (n) => setRound(n),
    // חסר משהו או תשובה לא מתאימה: אומרים מה חסר, לא מאפסים.
    nudge: (text) => { setFb({ kind: "nudge", text }); react(text, "retry", "thinking"); },
    // סבב תקין: שומרים את התוצאה ועוברים אחרי פעולה מפורשת.
    step: (text, action) => { setFb({ kind: "step", text, action }); react(text, null, "happy"); },
    pass: (text) => { setFb({ kind: "pass", text }); react(text, "success", "happy"); },
    clear: () => setFb(null),
  };
  return [fb, api, setFb];
}

// כותרת סבב: "סבב 2 מתוך 2" ומה השתנה. מקבלת מיקוד כשהסבב מתחלף.
export function RoundBanner({ api, round, total = 2, changed, summary }) {
  const ref = useRef(null);
  useEffect(() => { if (api) api.setRound(round); }, [round]);
  useEffect(() => { if (round > 1 && ref.current) ref.current.focus({ preventScroll: false }); }, [round]);
  if (total < 2) return null;
  return (
    <div className="bl-round">
      <h4 ref={ref} tabIndex={-1} data-round>סבב {round} מתוך {total}</h4>
      {round > 1 && changed && <p><b>מה השתנה:</b> {changed}</p>}
      {round > 1 && summary && <p className="bl-round-summary">{summary}</p>}
    </div>
  );
}

export function Challenge({ id, part, title, instruction, clips, onPass, onContinue, nextLabel, alreadyDone, hint, children }) {
  const key = `${id}.${part}`;
  const copy = challengeCopy[key] || {};
  const [round, setRound] = useState(1);
  const [fb, api] = useChallengeApi(key, setRound);
  const [passed, setPassed] = useState(false);
  const fbRef = useRef(null);
  const { stop } = useVoice();
  useEffect(() => { stop(); }, [round]); // סבב חדש: לא משמיעים קטע של הסבב הקודם
  const wrapped = {
    ...api,
    pass: (t) => { api.pass(t); setPassed(true); onPass && onPass(); },
  };
  const hasFb = fb !== null;
  useEffect(() => {
    if (hasFb && fbRef.current) fbRef.current.scrollIntoView({ block: "nearest", behavior: "auto" });
  }, [fb]);
  const ttl = copy.title || title;
  const ins = (round === 2 && copy.instruction2) || (typeof instruction === "string" ? instruction : copy.instruction);
  return (
    <section className="bl-game" aria-label={`אתגר ${key}`}>
      <div className="bl-game-top">
        <span className="bl-tag">אתגר {part} מתוך 2 · <bdi>{key}</bdi></span>
        <HearAll key={`${key}-${round}`} label="השמעת השאלה" clips={(copy.clips && copy.clips[round]) || clips || []} />
      </div>
      <h3 tabIndex={-1} data-stage-title>{ttl}</h3>
      {ins && <p className="bl-instruction">{ins}</p>}
      {children(wrapped, passed)}
      <div ref={fbRef} className={`bl-feedback${fb ? ` bl-${fb.kind}` : ""}`} role="status" aria-live="polite" hidden={!fb && !(alreadyDone && !passed)}>
        {fb && (
          <>
            <b>{fb.kind === "pass" ? "עלה חדש ביומן היער" : fb.kind === "step" ? "סבב תקין" : "בודקים עוד צעד"}</b>
            <p>{fb.text}</p>
            {fb.kind === "step" && fb.action && <Btn onClick={fb.action.onClick}>{fb.action.label}</Btn>}
          </>
        )}
        {!fb && alreadyDone && <p>כבר השלמתם את האתגר הזה. אפשר לשחק שוב או להמשיך.</p>}
      </div>
      {(passed || alreadyDone) && (
        <div className="bl-continue">
          <Btn onClick={onContinue}>{copy.nextLabel || nextLabel || "לאתגר הבא"}</Btn>
        </div>
      )}
      {hint && (
        <details className="bl-hint">
          <summary>פותחים רמז קטן</summary>
          <p>{hint}</p>
        </details>
      )}
    </section>
  );
}

// זיכרון קצר בתוך ההפעלה (לא נשמר בדפדפן) להשוואה בין אתגרים באותו שיעור, למשל 4.1 -> 4.2 ו-10.1.
export const sessionCarry = {};
