// מפת היער - מסך הבית
import React from "react";
import { motion } from "framer-motion";
import { Link } from "../router.jsx";
import { levels, lessons, pad } from "../content/curriculum.js";
import { useCourse } from "../store.jsx";
import { useVoice } from "../audio.jsx";
import { Mika, MikaPanel } from "../components/Mika.jsx";
import { Chip } from "../ui.jsx";

export default function MapScreen() {
  const { p } = useCourse();
  const { say, guideText } = useVoice();
  const next = lessons.find((l) => !p.done.includes(l.id));
  const challengeCount = p.challenges.length;
  return (
    <div className="mk-map">
      <section className="mk-hero">
        <div className="mk-hero-art">
          <img src="img/forest.jpg" alt="איור: מיקה הסנאית עם אגוז בשביל היער, ליד שוק מחברות, גינות ומצפה" />
        </div>
        <div className="mk-hero-text">
          <p className="mk-kicker">הרפתקת חורף · גילאי 8–12</p>
          <h1>מיקה הסנאית<br />והיער המלא אגוזים</h1>
          <p className="mk-hero-sub">מיקה רוצה להתכונן לחורף וגם ליהנות בדרך. נבנה איתה תוכניות, נפתח חנות דמיונית ונבדוק מה קורה כשהסיפור משתנה.</p>
          <div className="mk-actions">
            <Link className="mk-btn mk-btn-primary" to={next ? `/lesson/${next.id}` : "/lesson/12"}>
              {p.done.length ? "ממשיכים בהרפתקה" : "יוצאים לדרך עם מיקה"}
            </Link>
            <button type="button" className="mk-btn mk-btn-secondary" onClick={() => say("welcome", "happy")}>פוגשים את מיקה</button>
          </div>
          <p className="mk-smallprint">כדי לשמוע: מפעילים את הקול ליד מיקה ואז לוחצים על ״פוגשים את מיקה״. אפשר לשחק גם בלי צליל.</p>
        </div>
      </section>

      <MikaPanel mood="idle" text={guideText} />

      <section className="mk-status" aria-label="מצב המסע">
        <div><b>{p.done.length}</b><span>מתוך 12 שיעורים</span></div>
        <div><b>{challengeCount}</b><span>אתגרים נבדקו</span></div>
        <div><b>{p.missions.length}</b><span>משימות מחוץ למסך</span></div>
      </section>

      <div className="mk-values">
        <Chip>בונים במקום לנחש</Chip>
        <Chip>מותר לשנות תוכנית</Chip>
        <Chip>שואלים ומספרים</Chip>
      </div>

      <section aria-label="מפת היער">
        <h2 className="mk-map-title">מפת היער</h2>
        <p className="mk-map-sub">שלושה אזורים. שתים־עשרה הרפתקאות. מומלץ להתחיל מההתחלה, אבל כל השיעורים פתוחים. אין שעון, תחרות או עונש על הפסקה.</p>
        <div className="mk-islands">
          {levels.map((lv, li) => (
            <section className="mk-island" key={lv.name}>
              <div className="mk-island-title">
                <span className="mk-island-icon">{lv.icon}</span>
                <div>
                  <h3>{lv.name}</h3>
                  <p>{lv.description}</p>
                </div>
                <span className="mk-island-tag">{lv.tag}</span>
              </div>
              <div className="mk-nodes">
                {lessons.filter((l) => l.level === li).map((l) => {
                  const done = p.done.includes(l.id);
                  const started = p.challenges.some((c) => c.startsWith(l.id + "."));
                  return (
                    <motion.div key={l.id} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
                      <Link className={`mk-node${done ? " mk-node-done" : ""}${started && !done ? " mk-node-started" : ""}`} to={`/lesson/${l.id}`}>
                        <span className="mk-node-num">{done ? "✓" : pad(l.id)}</span>
                        <span className="mk-node-icon">{l.icon}</span>
                        <b>{l.title}</b>
                        <small>{l.subtitle}</small>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
