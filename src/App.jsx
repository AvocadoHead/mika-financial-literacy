import React, { useState, useCallback } from "react";
import { CourseProvider } from "./store.jsx";
import { VoiceProvider } from "./audio.jsx";
import { useRoute, Link } from "./router.jsx";
import MapScreen from "./screens/Map.jsx";
import LessonScreen from "./screens/Lesson.jsx";
import Grownups from "./screens/Grownups.jsx";

function Shell() {
  const route = useRoute();
  const [mood, setMood] = useState("idle");
  const onMood = useCallback((m) => {
    setMood(m);
    window.setTimeout(() => setMood("idle"), 3000);
  }, []);
  const lessonMatch = route.match(/^\/lesson\/(\d+)$/);
  return (
    <div className="mk-app" dir="rtl">
      <header className="mk-header">
        <Link to="/" className="mk-logo"><span aria-hidden="true">🐿️</span> מיקה הסנאית</Link>
        <nav>
          <Link to="/">מפת היער</Link>
          <Link to="/grownups">למבוגרים</Link>
        </nav>
      </header>
      <main>
        {lessonMatch ? (
          <LessonScreen id={Math.min(12, Math.max(1, Number(lessonMatch[1])))} key={lessonMatch[1]} />
        ) : route === "/grownups" ? (
          <Grownups />
        ) : (
          <MapScreen />
        )}
      </main>
      <footer className="mk-footer">
        <p>בלי פרסומות · בלי איסוף מידע · ההתקדמות נשמרת רק במכשיר הזה</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CourseProvider>
      <VoiceProvider onMood={() => {}}>
        <Shell />
      </VoiceProvider>
    </CourseProvider>
  );
}
