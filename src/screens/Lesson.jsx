// מסך שיעור - חמישה שלבים: סיפור, שני אתגרים, שיחה ומשימה, יומן מסע
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Link, navigate } from "../router.jsx";
import { levels, lessons, stageLabels, stageClips, pad } from "../content/curriculum.js";
import { useCourse } from "../store.jsx";
import { useVoice } from "../audio.jsx";
import { Mika, MikaPanel } from "../components/Mika.jsx";
import { Btn, HearAll } from "../ui.jsx";
import Games from "../challenges/index.jsx";
import { lessonLines } from "../content/lessonLines.js";
import { challengeCopy } from "../content/challengeCopy.js";

const FEELINGS = ["נהניתי", "היה מבלבל", "גיליתי משהו", "אני גאה בעצמי", "רוצה לנסות שוב"];
const reduceMotion = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const burst = () => reduceMotion() ? undefined : confetti({ disableForReducedMotion: true, particleCount: 90, spread: 75, origin: { y: 0.7 }, colors: ["#b06a32", "#4a7c43", "#e8b64c", "#efd9b8"] });

export default function LessonScreen({ id }) {
  const l = lessons.find((x) => x.id === id);
  const lines = lessonLines[l.id] || {};
  const { p, update, ready } = useCourse();
  const { say, sayNow, stop, guide, mood, setMood } = useVoice();
  const [stage, setStage] = useState(0);

  const c1 = p.challenges.includes(`${l.id}.1`);
  const c2 = p.challenges.includes(`${l.id}.2`);
  const done = p.done.includes(l.id);

  const pass = (part) => {
    if (!p.challenges.includes(`${l.id}.${part}`)) {
      update({ ...p, challenges: [...p.challenges, `${l.id}.${part}`] });
    }
    setMood("happy");
    burst();
  };

  useEffect(() => {
    guide(`היום נלמד: ${l.goal}`);
    return () => stop();
  }, [l.id]);

  // בכל מעבר שלב: מיקוד בכותרת החדשה, גלילה לראש, עצירת כל קריינות (גם ממתינה).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = window.requestAnimationFrame(() => {
      const h = document.querySelector("[data-stage-title]");
      if (h) h.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(t);
  }, [stage, l.id]);

  const change = (n) => {
    stop();
    setStage(n);
    window.scrollTo({ top: 0, behavior: "instant" });
    guide(
      n === 1 || n === 2 ? `אתגר ${l.id}.${n} מוכן! בנו את המצב, נסו ובדקו. אם משהו לא מסתדר, נתקן ביחד.`
      : n === 3 ? "עכשיו תורכם לדבר ולנסות מחוץ למסך. אני לא מקליטה או בודקת את השיחה."
      : n === 4 ? "ניקח רעיון אחד מהדרך. אפשר לשתף איך הרגשנו ולסיים את השיעור."
      : "נכיר את הסיפור ונכין ארגז כלים. אפשר גם לדלג ישר לאתגרים."
    );
  };

  const finish = () => {
    if (!done) update({ ...p, done: [...p.done, l.id] });
    say(l.id === 12 ? "finale" : "complete", "happy");
    burst();
    window.setTimeout(burst, 450);
    window.requestAnimationFrame(() => document.querySelector("[data-after-finish]")?.focus());
  };

  const nextLesson = lessons.find((x) => x.id === l.id + 1);
  const titleOf = (part) => (challengeCopy[`${l.id}.${part}`] || {}).title || `אתגר ${l.id}.${part}`;

  return (
    <article className="mk-lesson">
      <div className="mk-breadcrumb">
        <Link to="/">מפת היער</Link>
        <span> / שיעור {l.id} · {levels[l.level].tag}</span>
      </div>

      <div className="mk-lesson-title">
        <span className="mk-lesson-num">{pad(l.id)}</span>
        <div>
          <p className="mk-kicker">{levels[l.level].name} · שיעור {l.id} מתוך {lessons.length}</p>
          <h2><span aria-hidden="true">{l.icon}</span> {l.title}</h2>
          <p>{l.subtitle}</p>
        </div>
      </div>

      <p className="mk-goal"><b>היום נלמד:</b> {l.goal}</p>

      <MikaPanel mood={mood} text={useVoice().guideText} />

      <nav className="mk-steps" aria-label="שלבי השיעור">
        {stageLabels.map((s, i) => (
          <button key={s} type="button" aria-current={stage === i ? "step" : undefined}
            className={stage === i ? "mk-selected" : ""} onClick={() => change(i)}>
            <span>{i + 1}</span>
            <b>{s}{(i === 1 && c1) || (i === 2 && c2) || (i === 3 && p.missions.includes(l.id)) || (i === 4 && done) ? " ✓" : ""}</b>
          </button>
        ))}
      </nav>

      <div key={`${l.id}-${stage}`} className="mk-stage">

          {stage === 0 && (
            <>
              <section className="mk-story">
                <p className="mk-kicker">פרק {l.id} ביומן של מיקה</p>
                <h3 tabIndex={-1} data-stage-title>{lines.opener || "רגע לפני שמתחילים"}</h3>
                <HearAll label="השמעת הסיפור והכלים" clips={stageClips(l.id, 0)} />
                <p>{l.story}</p>
                <Btn variant="secondary" onClick={() => sayNow(`intro${pad(l.id)}`, "talking")}>מיקה מסבירה את המשחק</Btn>
                <p className="mk-smallprint">ההקלטה מסבירה את האתגרים. הסיפור וכללי הפעולות מופיעים גם בכתב.</p>
              </section>
              <h3>ארגז הכלים של היום</h3>
              <div className="mk-ideas">
                {l.ideas.map((idea, i) => (
                  <div className="mk-idea" key={idea.title}>
                    <span className="mk-idea-num">{i + 1}</span>
                    <h4>{idea.title}</h4>
                    <p>{idea.text}</p>
                  </div>
                ))}
              </div>
              <Btn onClick={() => change(1)}>מנסים בידיים, מתחילים באתגר {l.id}.1</Btn>
            </>
          )}

          {(stage === 1 || stage === 2) && (
            <div inert={!ready ? true : undefined}>
              <Games id={l.id} part={stage} onPass={() => pass(stage)}
                alreadyDone={stage === 1 ? c1 : c2}
                nextLabel={stage === 1 ? `לאתגר ${l.id}.2` : "למשימה"}
                onContinue={() => change(stage === 1 ? 2 : 3)}
                key={`${l.id}.${stage}`} />
            </div>
          )}

          {stage === 3 && <MissionStage l={l} lines={lines} onNext={() => change(4)} />}

          {stage === 4 && (
            <JournalStage l={l} lines={lines} done={done} c1={c1} c2={c2} titleOf={titleOf} go={change} onFinish={finish} />
          )}

          {stage === 4 && done && (
            <div className="mk-next">
              {nextLesson
                ? <Btn onClick={() => navigate(`/lesson/${nextLesson.id}`)} className="mk-after" >{`לשיעור הבא: ${nextLesson.title}`}</Btn>
                : <Btn onClick={() => navigate("/")}>חזרה למפת היער</Btn>}
            </div>
          )}
      </div>
    </article>
  );
}

function MissionStage({ l, lines, onNext }) {
  const { p, update, ready } = useCourse();
  const done = p.missions.includes(l.id);
  const toggle = () => update({ ...p, missions: done ? p.missions.filter((i) => i !== l.id) : [...p.missions, l.id] });
  return (
    <>
      <section className="mk-mission">
        <p className="mk-kicker">מחוץ למסך · בלי קנייה</p>
        <h3 tabIndex={-1} data-stage-title>{l.mission.title}</h3>
        {lines.mission && <p className="mk-lead">{lines.mission}</p>}
        <HearAll label="השמעת המשימה" clips={[`l${pad(l.id)}-conv`, `l${pad(l.id)}-mission`]} />
        <p>{l.mission.how}</p>
        <p><b>{l.mission.return}</b></p>
        <Btn variant="secondary" selected={done} disabled={!ready} onClick={toggle}>
          {done ? "✓ המשימה נעשתה" : "סמנו אחרי שעשיתם את המשימה"}
        </Btn>
        <p className="mk-smallprint">המשימה היא מחוץ למסך ואינה תנאי להמשך.</p>
        <Btn onClick={onNext}>{done ? "ליומן המסע" : "נעשה אחר כך, ליומן המסע"}</Btn>
      </section>
      {l.stretch && (
        <section className="mk-stretch">
          <p className="mk-kicker">רמת אגוזי הלוהט · למי שרוצה עוד</p>
          <p>{l.stretch}</p>
        </section>
      )}
    </>
  );
}

function JournalStage({ l, lines, done, c1, c2, titleOf, go, onFinish }) {
  const { p, update } = useCourse();
  const [text, setText] = useState(p.journal[l.id] || "");
  const feelings = p.feelings[l.id] || [];
  const saveText = (v) => { setText(v); update({ ...p, journal: { ...p.journal, [l.id]: v } }); };
  const toggleFeeling = (f) => {
    const cur = feelings.includes(f) ? feelings.filter((x) => x !== f) : [...feelings, f];
    update({ ...p, feelings: { ...p.feelings, [l.id]: cur } });
  };
  const ready = c1 && c2;
  const last = l.id === 12;
  return (
    <section className="mk-journal">
      <p className="mk-kicker">יומן המסע</p>
      <h3 tabIndex={-1} data-stage-title>{l.takeaway ? "לוקחים איתנו" : "יומן המסע"}</h3>
      {l.takeaway && <p className="mk-takeaway">{l.takeaway}</p>}
      {lines.journal && <p className="mk-lead">{lines.journal}</p>}
      <HearAll label="השמעת היומן" clips={[`l${pad(l.id)}-journal`]} />
      <p>מה לוקחים מהשיעור לחיים? אפשר לכתוב, להגיד בקול למבוגר, או לדלג ולכתוב אחר כך.</p>
      <textarea
        value={text}
        onChange={(e) => saveText(e.target.value)}
        placeholder="היום למדתי ש..."
        rows={3}
        aria-label="רשומה ביומן המסע"
      />
      <div className="mk-feelings">
        {FEELINGS.map((f) => (
          <button key={f} type="button" aria-pressed={feelings.includes(f)} className={feelings.includes(f) ? "mk-selected" : ""} onClick={() => toggleFeeling(f)}>{f}</button>
        ))}
      </div>
      {!ready && (
        <div className="mk-missing" role="status">
          <p>כדי לסיים את השיעור צריך להשלים את שני האתגרים. אפשר לחזור אליהם בכל רגע, ההתקדמות נשמרת.</p>
          {!c1 && <Btn variant="secondary" onClick={() => go(1)}>חזרה לאתגר {l.id}.1: {titleOf(1)}</Btn>}
          {!c2 && <Btn variant="secondary" onClick={() => go(2)}>חזרה לאתגר {l.id}.2: {titleOf(2)}</Btn>}
        </div>
      )}
      {ready && !done && <Btn onClick={onFinish}>{last ? "מסיימים את המסע" : "מסיימים את השיעור"}</Btn>}
      {done && <p className="mk-finished" role="status" tabIndex={-1} data-after-finish>{last ? "סיימתם את המסע" : "השיעור הושלם ✓"}</p>}
    </section>
  );
}
