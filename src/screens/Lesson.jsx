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
import Games from "../games/games.jsx";

const FEELINGS = ["נהניתי", "היה מבלבל", "גיליתי משהו", "אני גאה בעצמי", "רוצה לנסות שוב"];
const burst = () => confetti({ particleCount: 90, spread: 75, origin: { y: 0.7 }, colors: ["#b06a32", "#4a7c43", "#e8b64c", "#efd9b8"] });

export default function LessonScreen({ id }) {
  const l = lessons.find((x) => x.id === id);
  const { p, update, ready } = useCourse();
  const { say, stop, guide, read, enabled, playSeq } = useVoice();
  const [stage, setStage] = useState(0);
  const [mood, setMood] = useState("idle");
  const narrated = useRef("");

  useEffect(() => {
    if (!enabled) return;
    const key = `${l.id}:${stage}`;
    if (narrated.current === key) return;
    narrated.current = key;
    const t = window.setTimeout(() => playSeq(stageClips(l.id, stage)), 600);
    return () => window.clearTimeout(t);
  }, [stage, l.id, enabled]);

  const c1 = p.challenges.includes(`${l.id}.1`);
  const c2 = p.challenges.includes(`${l.id}.2`);
  const done = p.done.includes(l.id);

  const pass = (part) => {
    if (!p.challenges.includes(`${l.id}.${part}`)) {
      update({ ...p, challenges: [...p.challenges, `${l.id}.${part}`] });
    }
    setMood("happy");
    burst();
    window.setTimeout(() => setMood("idle"), 2500);
  };

  useEffect(() => {
    guide(`היום נלמד: ${l.goal} אפשר להתחיל לשחק מיד, או לבקש שאסביר את ההרפתקה.`);
    return () => stop();
  }, [l.id]);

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
  };

  const nextLesson = lessons.find((x) => x.id === l.id + 1);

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
          <h2>{l.icon} {l.title}</h2>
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
            <b>{s}{(i === 1 && c1) || (i === 2 && c2) || (i === 4 && done) ? " ✓" : ""}</b>
          </button>
        ))}
      </nav>

      <AnimatePresence mode="wait">
        <motion.div key={`${l.id}-${stage}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mk-stage">

          {stage === 0 && (
            <>
              <section className="mk-story">
                <p className="mk-kicker">פרק {l.id} ביומן של מיקה</p>
                <h3>רגע לפני שמתחילים</h3>
                <HearAll label="האזנה לסיפור ולכלים" clips={stageClips(l.id, 0)} />
                <p>{l.story}</p>
                <Btn variant="secondary" onClick={() => say(`intro${pad(l.id)}`, "talking")}>מיקה מסבירה את המשחק</Btn>
                <p className="mk-smallprint">ההקלטה מסבירה את האתגרים. הסיפור וכללי הפעולות מופיעים גם בכתב.</p>
              </section>
              <h3>ארגז הכלים של היום</h3>
              <div className="mk-ideas">
                {l.ideas.map((idea, i) => (
                  <motion.div className="mk-idea" key={idea.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <span className="mk-idea-num">{i + 1}</span>
                    <h4>{idea.title}</h4>
                    <p>{idea.text}</p>
                  </motion.div>
                ))}
              </div>
              <Btn onClick={() => change(1)}>מנסים בידיים, מתחילים באתגר {l.id}.1</Btn>
            </>
          )}

          {(stage === 1 || stage === 2) && (
            <div inert={!ready ? true : undefined}>
              <Games id={l.id} part={stage} onPass={() => pass(stage)} key={`${l.id}.${stage}`} />
              <div className="mk-stage-nav">
                {stage === 1 ? <Btn onClick={() => change(2)} disabled={!c1}>להמשיך לאתגר {l.id}.2</Btn> : <Btn onClick={() => change(3)} disabled={!c2}>ממשיכים לשיחה ולמשימה</Btn>}
              </div>
            </div>
          )}

          {stage === 3 && <MissionStage l={l} />}

          {stage === 4 && (
            <JournalStage l={l} done={done} c1={c1} c2={c2} onFinish={finish} />
          )}
        </motion.div>
      </AnimatePresence>

      {done && nextLesson && (
        <div className="mk-next">
          <Btn onClick={() => navigate(`/lesson/${nextLesson.id}`)}>לשיעור הבא: {nextLesson.icon} {nextLesson.title}</Btn>
        </div>
      )}
      {done && !nextLesson && (
        <div className="mk-next">
          <Btn onClick={() => navigate("/")}>חוזרים למפת היער</Btn>
        </div>
      )}
    </article>
  );
}

function MissionStage({ l }) {
  const { p, update, ready } = useCourse();
  const { read } = useVoice();
  const done = p.missions.includes(l.id);
  const toggle = () => update({ ...p, missions: done ? p.missions.filter((i) => i !== l.id) : [...p.missions, l.id] });
  return (
    <>
      <section className="mk-mission">
        <p className="mk-kicker">מחוץ למסך · בלי קנייה</p>
        <h3>{l.mission.title}</h3>
        <HearAll label="האזנה למשימה" clips={[`l${pad(l.id)}-mission`]} />
        <p>{l.mission.how}</p>
        <p><b>{l.mission.return}</b></p>
        <Btn variant="secondary" selected={done} disabled={!ready} onClick={toggle}>
          {done ? "✓ המשימה נעשתה" : "סמנו אחרי שעשיתם את המשימה"}
        </Btn>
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

function JournalStage({ l, done, c1, c2, onFinish }) {
  const { p, update } = useCourse();
  const [text, setText] = useState(p.journal[l.id] || "");
  const feelings = p.feelings[l.id] || [];
  const saveText = (v) => { setText(v); update({ ...p, journal: { ...p.journal, [l.id]: v } }); };
  const toggleFeeling = (f) => {
    const cur = feelings.includes(f) ? feelings.filter((x) => x !== f) : [...feelings, f];
    update({ ...p, feelings: { ...p.feelings, [l.id]: cur } });
  };
  return (
    <section className="mk-journal">
      <p className="mk-kicker">יומן המסע</p>
      <h3>{l.takeaway ? "לוקחים איתנו" : "יומן המסע"}</h3>
      {l.takeaway && <p className="mk-takeaway">{l.takeaway}</p>}
      <HearAll label="האזנה ליומן" clips={[`l${pad(l.id)}-journal`]} />
      <p>מה לוקחים מהשיעור לחיים? אפשר לכתוב או להגיד בקול למבוגר.</p>
      <textarea
        value={text}
        onChange={(e) => saveText(e.target.value)}
        placeholder="היום למדתי ש..."
        rows={3}
        aria-label="רשומה ביומן המסע"
      />
      <div className="mk-feelings">
        {FEELINGS.map((f) => (
          <button key={f} type="button" className={feelings.includes(f) ? "mk-selected" : ""} onClick={() => toggleFeeling(f)}>{f}</button>
        ))}
      </div>
      <Btn onClick={onFinish} disabled={!(c1 && c2)}>
        {done ? "השיעור הושלם ✓" : "מסיימים את השיעור"}
      </Btn>
      {!(c1 && c2) && <p className="mk-smallprint">כדי לסיים שיעור צריך להשלים את שני האתגרים. אפשר לחזור אליהם בכל רגע.</p>}
    </section>
  );
}
