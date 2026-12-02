// מפת היער - מסך הבית
import React from "react";
import { Link } from "../router.jsx";
import { levels, lessons, pad } from "../content/curriculum.js";
import { useCourse } from "../store.jsx";
import { useVoice } from "../audio.jsx";
import { MikaPanel } from "../components/Mika.jsx";
import { Chip } from "../ui.jsx";
import forestUrl from "../assets/forest.jpg";
import mikaAvatarUrl from "../assets/mika-avatar.png";

// תחנות על שביל מתפתל (אחוזים בתוך המפה). המסלול מתחיל למטה־ימין ומטפס למעלה.
const STOPS = [
  [76.0, 92.0], [65.1, 84.4], [41.6, 76.8], [25.1, 69.2],
  [29.4, 61.6], [51.0, 54.0], [71.7, 46.4], [74.3, 38.8],
  [56.5, 31.2], [33.3, 23.6], [24.1, 16.0], [36.5, 8.4],
];
const TRAIL_PATH = "M 76.0 92.0 L 75.9 91.2 L 75.5 90.5 L 75.0 89.7 L 74.1 89.0 L 73.1 88.2 L 71.9 87.4 L 70.5 86.7 L 68.8 85.9 L 67.1 85.2 L 65.1 84.4 L 63.0 83.6 L 60.9 82.9 L 58.6 82.1 L 56.2 81.4 L 53.8 80.6 L 51.3 79.8 L 48.9 79.1 L 46.4 78.3 L 44.0 77.6 L 41.6 76.8 L 39.3 76.0 L 37.1 75.3 L 35.0 74.5 L 33.1 73.8 L 31.3 73.0 L 29.6 72.2 L 28.2 71.5 L 27.0 70.7 L 25.9 70.0 L 25.1 69.2 L 24.5 68.4 L 24.1 67.7 L 24.0 66.9 L 24.1 66.2 L 24.4 65.4 L 25.0 64.6 L 25.8 63.9 L 26.8 63.1 L 28.0 62.4 L 29.4 61.6 L 31.0 60.8 L 32.8 60.1 L 34.7 59.3 L 36.8 58.6 L 39.0 57.8 L 41.3 57.0 L 43.6 56.3 L 46.1 55.5 L 48.5 54.8 L 51.0 54.0 L 53.4 53.2 L 55.9 52.5 L 58.2 51.7 L 60.5 51.0 L 62.8 50.2 L 64.8 49.4 L 66.8 48.7 L 68.6 47.9 L 70.2 47.2 L 71.7 46.4 L 73.0 45.6 L 74.0 44.9 L 74.9 44.1 L 75.5 43.4 L 75.8 42.6 L 76.0 41.8 L 75.9 41.1 L 75.6 40.3 L 75.0 39.6 L 74.3 38.8 L 73.3 38.0 L 72.1 37.3 L 70.7 36.5 L 69.1 35.8 L 67.3 35.0 L 65.4 34.2 L 63.3 33.5 L 61.2 32.7 L 58.9 32.0 L 56.5 31.2 L 54.1 30.4 L 51.7 29.7 L 49.2 28.9 L 46.7 28.2 L 44.3 27.4 L 41.9 26.6 L 39.6 25.9 L 37.4 25.1 L 35.3 24.4 L 33.3 23.6 L 31.5 22.8 L 29.9 22.1 L 28.4 21.3 L 27.1 20.6 L 26.1 19.8 L 25.2 19.0 L 24.6 18.3 L 24.2 17.5 L 24.0 16.8 L 24.1 16.0 L 24.4 15.2 L 24.9 14.5 L 25.7 13.7 L 26.6 13.0 L 27.8 12.2 L 29.2 11.4 L 30.8 10.7 L 32.6 9.9 L 34.5 9.2 L 36.5 8.4 L 38.7 7.6 L 40.9 6.9 L 43.3 6.1 L 45.7 5.4 L 48.2 4.6 L 50.6 3.8 L 53.1 3.1 L 55.5 2.3 L 57.9 1.6 L 60.2 0.8";

export default function MapScreen() {
  const { p, savedMessage } = useCourse();
  const { sayNow, guideText } = useVoice();
  const next = lessons.find((l) => !p.done.includes(l.id));
  const nextId = next ? next.id : 12;
  const mikaStop = STOPS[nextId - 1];
  return (
    <div className="mk-map">
      <section className="mk-hero">
        <div className="mk-hero-art">
          <img src={forestUrl} alt="איור: מיקה הסנאית עם אגוז בשביל היער, ליד שוק מחברות, גינות ומצפה" />
        </div>
        <div className="mk-hero-text">
          <p className="mk-kicker">הרפתקת חורף · גילאי <bdi>8–12</bdi></p>
          <h1>מיקה הסנאית<br />והיער המלא אגוזים</h1>
          <p className="mk-hero-sub">מיקה רוצה להתכונן לחורף וגם ליהנות בדרך. נבנה איתה תוכניות, נפתח חנות דמיונית ונבדוק מה קורה כשהסיפור משתנה.</p>
          <div className="mk-actions">
            <Link className="mk-btn mk-btn-primary" to={next ? `/lesson/${next.id}` : "/lesson/12"}>
              {p.done.length ? "ממשיכים בהרפתקה" : "יוצאים לדרך עם מיקה"}
            </Link>
            <button type="button" className="mk-btn mk-btn-secondary" onClick={() => sayNow("welcome", "happy")}>פוגשים את מיקה</button>
          </div>
          <p className="mk-smallprint">כדי לשמוע: מפעילים את הקול ליד מיקה ואז לוחצים על ״פוגשים את מיקה״. אפשר לשחק גם בלי צליל.</p>
        </div>
      </section>

      <MikaPanel mood="idle" text={guideText} />
      {savedMessage ? <p className="mk-smallprint">לא נשמר: ההתקדמות נשארת רק עד שסוגרים את הדף הזה.</p> : null}

      <section className="mk-status" aria-label="מצב המסע">
        <div><b>{p.done.length}</b><span>מתוך 12 שיעורים</span></div>
        <div><b>{p.challenges.length}</b><span>אתגרים נבדקו</span></div>
        <div><b>{p.missions.length}</b><span>משימות מחוץ למסך</span></div>
      </section>

      <div className="mk-values">
        <Chip>בונים במקום לנחש</Chip>
        <Chip>מותר לשנות תוכנית</Chip>
        <Chip>שואלים ומספרים</Chip>
      </div>

      <section aria-label="מפת היער">
        <h2 className="mk-map-title">מפת היער</h2>
        <p className="mk-map-sub">שביל אחד, שתים־עשרה תחנות. מומלץ ללכת בסדר, אבל אפשר לקפוץ לכל תחנה. אין שעון, תחרות או עונש על הפסקה.</p>
        <div className="mk-trail-legend" aria-hidden="true">
          {levels.map((lv) => <span key={lv.name}>{lv.icon} {lv.name}</span>)}
        </div>
        <div className="mk-trail">
          <img className="mk-trail-bg" src={forestUrl} alt="" aria-hidden="true" />
          <div className="mk-trail-scrim" aria-hidden="true" />
          <svg className="mk-trail-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={TRAIL_PATH} fill="none" pathLength="1" />
          </svg>
          {lessons.map((l) => {
            const done = p.done.includes(l.id);
            const current = l.id === nextId;
            const locked = !done && !current;
            const [x, y] = STOPS[l.id - 1];
            return (
              <Link
                key={l.id}
                to={`/lesson/${l.id}`}
                className={`mk-stop${x > 50 ? " mk-stop-flip" : ""}${done ? " mk-stop-done" : ""}${current ? " mk-stop-current" : ""}${locked ? " mk-stop-locked" : ""}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                aria-label={`תחנה ${pad(l.id)}: ${l.title}${done ? ", הושלמה" : current ? ", התחנה הבאה" : ""}`}
              >
                <span className="mk-stop-dot">
                  {done ? "✓" : locked ? (
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <path d="M7 11V8a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h1zm2 0h6V8a3 3 0 0 0-6 0v3z" fill="currentColor"/>
                    </svg>
                  ) : pad(l.id)}
                </span>
                <span className="mk-stop-label">{l.title}</span>
              </Link>
            );
          })}
          <div
            className="mk-trail-mika"
            style={{ left: `${mikaStop[0]}%`, top: `${mikaStop[1]}%` }}
            aria-hidden="true"
          >
            <img src={mikaAvatarUrl} alt="" />
          </div>
        </div>
      </section>
    </div>
  );
}
