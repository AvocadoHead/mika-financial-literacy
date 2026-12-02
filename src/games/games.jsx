import React from "react";
import { Btn, Counter, NutPile, ItemIcon, HearAll, money } from "../ui.jsx";
import { useVoice } from "../audio.jsx";
// jsx-runtime signature: (type, props, key) — key must become props.key for createElement
const _jx = (type, props, key) => React.createElement(type, key === undefined || key === null ? props : { ...props, key });
const jsx = _jx, jsxs = _jx, Fragment = React.Fragment;
const ne2 = Btn;
const useBalut = useVoice;
const useState = React.useState;
const useEffect = React.useEffect;

function Pack({ part, pass, retry }) {
    const [cold, setCold] = useState(false), [items, setItems] = useState({}), [first, setFirst] = useState(false), [pick, setPick] = useState(""), [tried, setTried] = useState([]);
    const cards = [["מים", ""], ["מעיל חם", ""], ["פסל אגוז", ""], ["כובע נוסף", ""]];
    if (part === 2) return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "כרטיס אחד, שתי הרפתקאות" }),
      /* @__PURE__ */ jsx("p", { children: "יש בקופה 10 אגוזים. כרטיס לסרט עולה 10, וגם משחק עולה 10. הכניסו את הקופה לבילוי אחד וגלו מה מחכה לפעם אחרת. נסו גם את הבחירה השנייה." }),
      /* @__PURE__ */ jsx("div", { className: "bl-choice-grid", children: [["סרט", ""], ["משחק", ""]].map(([s, e2]) => /* @__PURE__ */ jsxs("button", { className: pick === s ? "bl-selected" : "", type: "button", onClick: () => {
        setPick(s);
        setTried((prev) => [.../* @__PURE__ */ new Set([...prev, s])]);
      }, children: [
        /* @__PURE__ */ jsx(ItemIcon, { kind: s }),
        /* @__PURE__ */ jsx("b", { children: s }),
        /* @__PURE__ */ jsx("small", { children: "10 אגוזים" })
      ] }, s)) }),
      pick && /* @__PURE__ */ jsxs("div", { className: "bl-result", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          "נבחר: ",
          pick,
          ". קופה פנויה: 0."
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          "באותם אגוזים לא נוכל עכשיו לבחור גם ",
          pick === "סרט" ? "משחק" : "סרט",
          ". זה הוויתור, לא ציון לאופי ולא הוכחה לטעות."
        ] })
      ] }),
      /* @__PURE__ */ jsx(ne2, { disabled: tried.length < 2, onClick: () => pass("ניסיתם שתי בחירות וראיתם שלכל בחירה יש חלופה שלא נבחרה. אפשר להעדיף בילויים שונים ולשנות תוכנית בעתיד.", "changed"), children: "מספרים בקול על מה ויתרנו וממשיכים" })
    ] });
    const need = cold ? "מעיל חם" : "מים";
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: cold ? "אותו תיק, יום קר" : "אורזים ליום חם" }),
      /* @__PURE__ */ jsx("p", { children: cold ? "עכשיו הסיפור השתנה: יש כבר מים בתיק, ומגיע קור חזק. מה חייב להצטרף היום?" : "מיקה יוצאת ביום חם. המעיל שלה תקין ומחכה בבית, ויש מקום לעוד חפצים ביום אחר. מה צריך עכשיו ומה יכול לחכות?" }),
      /* @__PURE__ */ jsx("p", { className: "bl-instruction", children: "בכל שורה בוחרים אם להוסיף לתיק עכשיו או להשאיר בחוץ היום. אפשר להחליף בחירה." }),
      cards.map(([s, e2]) => /* @__PURE__ */ jsxs("div", { className: "bl-sort-row", children: [
        /* @__PURE__ */ jsxs("b", { children: [
          /* @__PURE__ */ jsx(ItemIcon, { kind: s }),
          s
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("button", { type: "button", className: items[s] === "now" ? "bl-selected" : "", onClick: () => setItems((prev) => ({ ...prev, [s]: "now" })), children: "נוסיף לתיק עכשיו" }),
          /* @__PURE__ */ jsx("button", { type: "button", className: items[s] === "later" ? "bl-selected" : "", onClick: () => setItems((prev) => ({ ...prev, [s]: "later" })), children: "נשאיר בחוץ היום" })
        ] })
      ] }, s)),
      /* @__PURE__ */ jsx(ne2, { onClick: () => {
        if (cards.some(([s]) => !items[s])) return retry("עוד לא מיינו את כל ארבעת החפצים. אפשר לשנות כל בחירה.");
        if (cards.some(([s]) => items[s] !== (s === need ? "now" : "later"))) return retry(cold ? "ביום הקר יש מים כבר בתיק. המעיל החם הוא מה שחסר עכשיו." : "המים עוזרים ביום החם הזה. שאר החפצים יכולים לחכות בסיפור שלנו. זה לא הופך רצונות לדברים רעים.");
        if (!cold) {
          setFirst(true);
          setCold(true);
          setItems({});
          retry("מיינתם את היום החם. עכשיו נהיה קר ויש מים בתיק. מיינו שוב לפי המצב החדש.");
        } else pass("המעיל החליף תפקיד כשהמצב השתנה. צורך תלוי בסיפור. מותר לרצות גם פסל של אגוז, ולבחור לחכות.");
      }, children: first ? "בודקים את היום הקר" : "סוגרים תיק ובודקים" })
    ] });
  }
  function Shop({ part, pass, retry, setHear }) {
    const [pack, setPack] = useState(0), [dist, setDist] = useState([0, 0, 0]), [small, setSmall] = useState(0), [big, setBig] = useState(0), [checked, setChecked] = useState([]);
    useEffect(() => {
      setHear(part === 1 ? [pack ? "l02-ch1-round2" : "l02-ch1-task"] : ["l02-ch2-task"]);
    }, [part, pack]);
    if (part === 1) {
      const qty2 = pack ? 5 : 3, total = pack ? 25 : 12, used = dist.reduce((a, b) => a + b, 0);
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("h3", { children: "כל אגוז מוצא מחברת" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "חבילה ",
          pack ? "גדולה" : "קטנה",
          ": ",
          qty2,
          " מחברות באותה איכות, במחיר כולל של ",
          total,
          " אגוזים. חלקו את המחיר שווה בשווה בין המחברות כדי לגלות מחיר לאחת."
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bl-meter", children: [
          "נשארו לחלק: ",
          /* @__PURE__ */ jsx("b", { children: total - used }),
          " מתוך ",
          total
        ] }),
        /* @__PURE__ */ jsx("div", { className: "bl-jar-grid", children: dist.map((v, i) => /* @__PURE__ */ jsxs("div", { className: "bl-jar", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx(ItemIcon, { kind: "מחברת" }),
            " מחברת ",
            i + 1
          ] }),
          /* @__PURE__ */ jsx(NutPile, { n: v }),
          /* @__PURE__ */ jsx(Counter, { label: `אגוזים למחברת ${i + 1}`, value: v, max: v + total - used, onChange: (n) => setDist(dist.map((x2, j) => i === j ? n : x2)) })
        ] }, i)) }),
        /* @__PURE__ */ jsx(ne2, { onClick: () => {
          if (used !== total || new Set(dist).size !== 1) return retry("עדיין לא חילקנו את כל המחיר שווה בשווה. נשארו " + (total - used) + " אגוזים לחלוקה.");
          if (!pack) {
            setPack(1);
            setDist([0, 0, 0, 0, 0]);
            retry("ארבעה לכל מחברת בחבילה הקטנה. עכשיו נסו חמישה במחיר עשרים וחמישה.");
          } else pass("קטנה: 12 חלקי 3 הם 4. גדולה: 25 חלקי 5 הם 5. בסיפור הזה החבילה הקטנה זולה יותר למחברת. גודל לבדו לא קובע.");
        }, children: "בודקים חלוקה" })
      ] });
    }
    const qty = small * 3 + big * 10, cost = small * 12 + big * 30, spare = Math.max(0, qty - 6), key = `${small}-${big}`;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "עשר מחברות, אבל צריך רק שש" }),
      /* @__PURE__ */ jsx("p", { children: "למועצת היער צריך 6 מחברות. קטנה: 3 ב־12, כלומר 4 לאחת. ענקית: 10 ב־30, כלומר 3 לאחת. כל המחברות באותה איכות. בנו שתי הזמנות שונות שמספיקות לשש ובדקו את המחיר הכולל." }),
      /* @__PURE__ */ jsx(Counter, { label: "חבילות קטנות", value: small, max: 4, onChange: setSmall }),
      /* @__PURE__ */ jsx(Counter, { label: "חבילות ענקיות", value: big, max: 2, onChange: setBig }),
      /* @__PURE__ */ jsxs("div", { className: "bl-result", children: [
        /* @__PURE__ */ jsxs("b", { children: [
          qty,
          " מחברות \xB7 ",
          cost,
          " אגוזים לתשלום"
        ] }),
        /* @__PURE__ */ jsx("p", { children: qty < 6 ? `חסרות עוד ${6 - qty}.` : `נשארות ${spare} מחברות שלא דרושות כרגע.` })
      ] }),
      /* @__PURE__ */ jsxs(ne2, { onClick: () => {
        if (qty < 6) return retry("ההזמנה עוד לא מספיקה לשש מחברות. הוסיפו או החליפו חבילה.");
        setChecked((prev) => [.../* @__PURE__ */ new Set([...prev, key])]);
        if ((/* @__PURE__ */ new Set([...checked, key])).size < 2) return retry("שמנו לב למחיר הכולל ולעודף. שנו את ההזמנה ובדקו אפשרות מספיקה אחרת.");
        pass("שתי קטנות עולות 24 לשש, וענקית עולה 30 לעשר. מחיר זול ליחידה יכול לעלות יותר בסך הכול. אם יש שימוש עתידי אמיתי לעודף, גם זה שיקול. לא חייבים לקנות כאן שום דבר.");
      }, children: [
        "בדיקת הזמנה ",
        checked.length > 0 ? "נוספת" : ""
      ] })
    ] });
  }
  function Save({ part, pass, retry, setHear }) {
    const [weeks, setWeeks] = useState(0), [skip, setSkip] = useState(false), [extra, setExtra] = useState(0), [wait, setWait] = useState(0);
    useEffect(() => {
      setHear(part === 2 && skip ? ["l03-ch2-task", "l03-ch2-expanded"] : [`l03-ch${part}-task`]);
    }, [part, skip]);
    if (part === 1) {
      const sum2 = 15 + weeks * 5;
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("h3", { children: "הגשר אל הטלסקופ" }),
        /* @__PURE__ */ jsx("p", { children: "הטלסקופ עולה 60 אגוזים. בקופה 15, ובכל שבוע משחק מצטרפים 5. הוסיפו שבוע במונה כדי להתקדם על הגשר. אפשר גם לחזור צעד." }),
        /* @__PURE__ */ jsxs("div", { className: "bl-target", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx(ItemIcon, { kind: "טלסקופ" }),
            " יעד 60"
          ] }),
          /* @__PURE__ */ jsx("progress", { max: 60, value: Math.min(60, sum2) }),
          /* @__PURE__ */ jsxs("b", { children: [
            sum2,
            " בקופה \xB7 חסרים ",
            Math.max(0, 60 - sum2)
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "bl-stepping", children: Array.from({ length: 9 }, (_2, i) => /* @__PURE__ */ jsx("span", { className: i < weeks ? "bl-lit" : "", children: i + 1 }, i)) }),
        /* @__PURE__ */ jsx(Counter, { label: "שבועות עם תוספת של חמישה", value: weeks, max: 12, onChange: setWeeks }),
        /* @__PURE__ */ jsx(ne2, { onClick: () => sum2 === 60 ? pass("חסרו 45. תשעה שבועות של 5 משלימים את היעד. זו קופת משחק, לא דרישה לקבל דמי כיס קבועים בבית.") : retry(sum2 < 60 ? "הגשר עוד לא מגיע לשישים. נסו עוד צעדים של חמישה." : "עברנו את היעד המדויק של התרגיל. אפשר לחזור צעד, בלי לאבד את מה שלמדנו."), children: "פותחים את תיבת הטלסקופ" })
      ] });
    }
    const sum = 55 + extra + wait * 5;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "קלף: שבוע בלי תוספת" }),
      /* @__PURE__ */ jsx("p", { children: "עברו 9 שבועות, אבל באחד מהם לא היה מה להוסיף. לכן בקופה 55, לא 60. מיקה מרגישה מאוכזבת. לחצו כדי לתת לה מקום לנשום, ואז בנו דרך להמשך." }),
      /* @__PURE__ */ jsx(ne2, { variant: "secondary", selected: skip, onClick: () => setSkip(true), children: "עוצרים לנשימה, לא מוחקים את התוכנית" }),
      skip && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Counter, { label: "שבועות נוספים בקצב הקודם", value: wait, max: 3, onChange: setWait }),
        /* @__PURE__ */ jsx(Counter, { label: "הוספה דמיונית חד פעמית אם זמינה", value: extra, max: 10, step: 5, onChange: setExtra }),
        /* @__PURE__ */ jsxs("div", { className: "bl-result", children: [
          "בקופה לפי התוכנית החדשה: ",
          sum,
          ". יעד: 60.",
          /* @__PURE__ */ jsx("p", { children: "אפשר גם להחליף יעד או להמתין בלי כסף חדש. כאן נתרגל קודם השלמה ל־60." })
        ] }),
        /* @__PURE__ */ jsx(ne2, { onClick: () => sum === 60 ? pass("התאמתם את הזמן או את התוספת הזמינה. אין חובה למצוא כסף חדש. שבוע בלי תוספת אינו כישלון, ואפשר לשנות יעד.", "changed") : retry("נסו תוכנית שמגיעה לשישים בדיוק. שבוע נוסף אחד בקצב חמישה הוא דרך אחת, לא היחידה."), children: "מעדכנים את הגשר" })
      ] })
    ] });
  }
  function Budget({ part, pass, retry, setHear }) {
    const [food, setFood] = useState(false), [souvenir, setSouvenir] = useState(false), [sticker, setSticker] = useState(false);
    useEffect(() => {
      setHear([`l04-ch${part}-task`, "l04-toggle-labels"]);
    }, [part]);
    const base = part === 1 ? 26 : 30, cost = base + (food ? part === 1 ? 10 : 12 : 0) + (souvenir ? part === 1 ? 6 : 8 : 0) + (sticker ? 2 : 0), left = 40 - cost;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: part === 1 ? "קופת הטיול" : "קלף יוקר: משנים תוכנית" }),
      /* @__PURE__ */ jsx("p", { children: part === 1 ? "יש 40. כניסה 18 ונסיעה 8 הן הוצאות הבסיס. בחרו תוספות אם רוצים, והשאירו לפחות 4 לרזרבה." : "כעת הכניסה עלתה ל־20 והנסיעה ל־10. גם מחיר הדוכן והמזכרת עלה בשניים. שמרו את הטיול במסגרת 40 עם רזרבה של לפחות 4. מותר לצמצם." }),
      /* @__PURE__ */ jsxs("div", { className: "bl-receipt", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "כניסה ונסיעה, חובה בסיפור" }),
          /* @__PURE__ */ jsx("b", { children: base })
        ] }),
        [{ key: "food", label: `אוכל בדוכן, ${part === 1 ? 10 : 12}`, on: food, set: setFood }, { key: "souvenir", label: `מזכרת, ${part === 1 ? 6 : 8}`, on: souvenir, set: setSouvenir }, { key: "sticker", label: "מדבקה, 2", on: sticker, set: setSticker }].map((x2) => /* @__PURE__ */ jsxs("button", { type: "button", className: x2.on ? "bl-selected" : "", onClick: () => x2.set(!x2.on), children: [
          /* @__PURE__ */ jsxs("span", { children: [
            x2.on ? "✓" : "○",
            " ",
            x2.label
          ] }),
          /* @__PURE__ */ jsx("small", { children: x2.on ? "להסרה" : "להוספה" })
        ] }, x2.key)),
        /* @__PURE__ */ jsx("p", { children: food ? "נבחר דוכן." : "אוכל מהבית נבחר, ללא הוצאת אגוזי משחק נוספת." }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "סך ההוצאה" }),
          /* @__PURE__ */ jsx("b", { children: cost })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "רזרבה שנשארת" }),
          /* @__PURE__ */ jsx("b", { className: left < 4 ? "bl-over" : "", children: left })
        ] })
      ] }),
      /* @__PURE__ */ jsx(ne2, { onClick: () => left >= 4 ? pass(`התוכנית משתמשת ב־${cost} ומשאירה ${left} לרזרבה. אפשר ליהנות מבחירות שונות. ${part === 2 ? "עדכנתם את התוכנית כשהמחיר השתנה." : "לא צריך לבזבז את כל הקופה."}`, part === 2 ? "changed" : "success") : retry(`נשארו ${left}, אבל המשימה מבקשת לפחות 4. הסירו או החליפו תוספת. אפשר להביא אוכל מהבית בסיפור.`), children: "יוצאים לדרך עם התוכנית" })
    ] });
  }
  function Advert({ part, pass, retry }) {
    const [removed, setRemoved] = useState([]), [order, setOrder] = useState([]);
    if (part === 1) {
      const rows = ["רק היום! מהר לפני שייגמר!", "כולם כבר קנו, אל תישארו בחוץ!", "גרביים זוהרות במחיר 12 אגוזי משחק", "תהיו הכי אהובים ביער!"];
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("h3", { children: "מנקים את שלט הפרסומת" }),
        /* @__PURE__ */ jsx("p", { children: "לחצו על שלוש שורות שמנסות להלחיץ או להבטיח אהדה. הן יתקפלו. השאירו את משפט המידע, שגם אותו אפשר לבדוק." }),
        /* @__PURE__ */ jsxs("div", { className: "bl-ad", children: [
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("h4", { children: "גרביים זוהרות לזנב" }),
          rows.map((s, i) => /* @__PURE__ */ jsxs("button", { type: "button", className: removed.includes(i) ? "bl-crossed" : "", onClick: () => setRemoved(removed.includes(i) ? removed.filter((x2) => x2 !== i) : [...removed, i]), children: [
            removed.includes(i) ? "↶ להחזיר: " : "",
            s
          ] }, s))
        ] }),
        /* @__PURE__ */ jsx(ne2, { onClick: () => removed.length === 3 && ![...removed].includes(2) ? pass("קילפתם דחיפות, לחץ חברתי והבטחה להיות אהובים. נשאר מידע על מחיר. גם מחיר צריך לבדוק, והבחירה עדיין שלכם.") : retry("חפשו דחיפות, טענה שכולם קנו והבטחת אהדה. המחיר הוא מידע, לא הוכחה שכדאי לקנות."), children: "תולים שלט הוגן יותר" })
      ] });
    }
    const actions = ["פונים למבוגר שסומכים עליו", "עוצרים לפני המשך", "לא מוסרים פרטים"];
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "מתנה עם סימן שאלה" }),
      /* @__PURE__ */ jsx("p", { children: "מודעה דמיונית מבקשת שם, כתובת ותמונה תמורת מתנה. אין כאן שדות אמיתיים ולא שולחים דבר. בנו סדר פעולה בטוח בלחיצה על הפעולות, ואז תרגלו אותו בקול." }),
      /* @__PURE__ */ jsx("div", { className: "bl-token-row", children: actions.filter((s) => !order.includes(s)).map((s) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setOrder((prev) => [...prev, s]), children: s }, s)) }),
      /* @__PURE__ */ jsx("ol", { className: "bl-sequence", children: order.map((s, i) => /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("span", { children: s }),
        /* @__PURE__ */ jsx("button", { type: "button", "aria-label": `הסרת שלב ${i + 1}`, onClick: () => setOrder(order.filter((_2, j) => j !== i)), children: "להחזיר" })
      ] }, s)) }),
      /* @__PURE__ */ jsx(ne2, { onClick: () => order.join("|") === ["עוצרים לפני המשך", "לא מוסרים פרטים", "פונים למבוגר שסומכים עליו"].join("|") ? pass("עוצרים, לא מוסרים פרטים ומתייעצים לפני כל המשך. מתנה לא מצדיקה חשיפה. אף פרט לא נאסף בתרגיל.", "safe") : retry("התחילו בעצירה לפני כל פעולה, השאירו את הפרטים אצלכם, ואז פנו למבוגר שסומכים עליו. אפשר להחזיר שלב ולבנות מחדש."), children: "מריצים את הסיום הבטוח" })
    ] });
  }
  function Stall({ part, pass, retry }) {
    const [sales, setSales] = useState(0), [costs, setCosts] = useState(0), [rules, setRules] = useState([false, false, false]);
    if (part === 1) return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "הדוכן הדמיוני של מיקה ותום" }),
      /* @__PURE__ */ jsx("p", { children: "מכרו במשחק 8 סימניות, 5 אגוזים לאחת. הכנסה היא מה שנכנס. אחרי המכירות העבירו 16 לקופת החומרים, ובדקו מה נשאר." }),
      /* @__PURE__ */ jsx(Counter, { label: "סימניות שנמכרו במשחק", value: sales, max: 8, onChange: setSales }),
      /* @__PURE__ */ jsxs("div", { className: "bl-result", children: [
        "הכנסה: ",
        sales * 5,
        ". קופת חומרים: ",
        costs,
        ". בקופה אחרי חומרים: ",
        sales * 5 - costs,
        "."
      ] }),
      /* @__PURE__ */ jsx(Counter, { label: "אגוזים שמחזירים עבור חומרים", value: costs, max: Math.min(40, sales * 5), onChange: setCosts }),
      /* @__PURE__ */ jsx(ne2, { onClick: () => sales === 8 && costs === 16 ? pass("הכנסה 40, פחות עלויות חומרים 16, רווח 24 במודל הפשוט שלנו. בעולם האמיתי יש עוד עלויות, זמן ומסים.") : retry("השלימו שמונה מכירות והעבירו שישה עשר לחומרים. ארבעים הם הכנסה, לא כל הרווח."), children: "סוגרים את קופת הדוכן" })
    ] });
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "שלט הבטיחות של הדוכן" }),
      /* @__PURE__ */ jsx("p", { children: "מיקה מתלהבת ורוצה למכור לבד מחר. במקום זה בונים שלט לתרגול בטוח. בכל שורה עושים פעולה קטנה מחוץ למסך, ואז מסמנים רק אם ניסיתם." }),
      ["אומרים בקול: זה דוכן דמיוני. לא מוכרים ולא משלמים באמת.", "ממנים בוגר דמיוני אחראי, ואומרים שעבודה אמיתית צריכה ליווי וכללים מתאימים.", "מתרגלים בקול: לא פונים לזרים, לא משתפים פרטים ולא יוצאים למכור לבד."].map((s, i) => /* @__PURE__ */ jsxs("button", { type: "button", className: `bl-rule ${rules[i] ? "bl-selected" : ""}`, onClick: () => setRules(rules.map((x2, j) => i === j ? !x2 : x2)), children: [
        /* @__PURE__ */ jsxs("b", { children: [
          rules[i] ? "✓" : "○",
          " כלל ",
          i + 1
        ] }),
        /* @__PURE__ */ jsx("span", { children: s })
      ] }, s)),
      /* @__PURE__ */ jsx("p", { className: "bl-smallprint", children: "זה סימון עצמי, לא בדיקה של הדיבור. אין הקלטה או זיהוי קול." }),
      /* @__PURE__ */ jsx(ne2, { disabled: !rules.every(Boolean), onClick: () => pass("בנינו גבול בין תרגול לבין עבודה אמיתית. אפשר ללמוד הכנסה ועלויות בלי מכירה, התחייבות או פנייה לאנשים.", "safe"), children: "תולים את שלט הבטיחות" })
    ] });
  }
  function Interest({ part, pass, retry, setHear }) {
    const [n, setN] = useState(0), [base, setBase] = useState(100), [first, setFirst] = useState(false), [seen, setSeen] = useState([]);
    useEffect(() => {
      setHear(part === 1 ? [base === 100 ? "l07-ch1-task" : "l07-ch1-round2"] : ["l07-ch2-task"]);
    }, [part, base]);
    if (part === 1) {
      const answer = base / 10;
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("h3", { children: "עשירית היא חלק מתוך עשרה שווים" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "מחלקים ",
          base,
          " אגוזים לעשר קבוצות שוות. כל קבוצה מכילה ",
          answer,
          ". בנו קבוצה אחת בעזרת הכפתורים: זאת עשירית, כלומר 10%."
        ] }),
        /* @__PURE__ */ jsx("div", { className: "bl-percent", "aria-label": "עשר קבוצות שוות", children: Array.from({ length: 10 }, (_2, i) => /* @__PURE__ */ jsx("div", { className: i === 0 && n === answer ? "bl-lit" : "", children: i === 0 ? n : answer }, i)) }),
        /* @__PURE__ */ jsx(Counter, { label: "אגוזים בקבוצה שבונים", value: n, max: 15, onChange: setN }),
        /* @__PURE__ */ jsxs("p", { children: [
          "אחרי תוספת של הקבוצה שבניתם, הסכום יהיה ",
          base + n,
          ". זו תוספת קבועה לתרגיל של שנה אחת."
        ] }),
        /* @__PURE__ */ jsx(ne2, { onClick: () => {
          if (n !== answer) return retry(`עשירית מ־${base} היא קבוצה אחת מתוך עשר שוות. נסו ${answer}.`);
          if (!first) {
            setFirst(true);
            setBase(50);
            setN(0);
            retry("מאה ועוד עשרה הם מאה ועשרה. עכשיו סכום הבסיס חמישים. בנו עשירית ממנו.");
          } else pass("עשירית מ־100 היא 10; עשירית מ־50 היא 5. ריבית תלויה גם בזמן ובתנאים. חוסך עשוי לקבל, ולווה עשוי לשלם.");
        }, children: "מפעילים את מכונת השנה" })
      ] });
    }
    const vals = [["fixed", "תרגיל קבוע", "100 ועוד 10 הם 110. הוגדרה תוספת קבועה, לשנה אחת."], ["up", "השקעה דמיונית, תרחיש עולה", "הסכום עולה ל־120. זה תרחיש שהמצאנו, לא הבטחה."], ["down", "השקעה דמיונית, תרחיש יורד", "הסכום יורד ל־80. בעולם האמיתי אפשר לאבד גם יותר."]];
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "פותחים חלונות, לא מבטיחים עתיד" }),
      /* @__PURE__ */ jsx("p", { children: "פתחו את שלושת החלונות. המספרים הומצאו להסבר, ולא מתארים ריבית מוצעת או הסתברויות אמיתיות." }),
      /* @__PURE__ */ jsx("div", { className: "bl-scenarios", children: vals.map(([key, title, text]) => /* @__PURE__ */ jsxs("button", { type: "button", className: seen.includes(key) ? "bl-selected" : "", onClick: () => setSeen((prev) => [.../* @__PURE__ */ new Set([...prev, key])]), children: [
        /* @__PURE__ */ jsx("b", { children: title }),
        /* @__PURE__ */ jsx("span", { children: seen.includes(key) ? text : "לפתיחת החלון" })
      ] }, key)) }),
      /* @__PURE__ */ jsx(ne2, { disabled: seen.length < 3, onClick: () => pass("בתרגיל קבוע יודעים מה ההנחה. השקעה אמיתית יכולה לעלות או לרדת, ויש תנאים, עמלות וסיכונים. התרגיל אינו הבטחה.", "discovery"), children: "מספרים למיקה מה המכונה לא יודעת" })
    ] });
  }
  function Garden({ part, pass, retry }) {
    const [n, setN] = useState(part === 1 ? 50 : 50), [seen, setSeen] = useState([]);
    const safe = 100 - n, good = safe + n * 1.2, bad = safe + n * 0.6;
    const change = (v) => {
      setN(v);
      setSeen([]);
    };
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: part === 1 ? "הגינה ושני חלונות העונה" : "הסירה שצריך כבר מחר" }),
      /* @__PURE__ */ jsx("p", { children: part === 1 ? "מחלקים 100 אגוזים בין קופה ללא שינוי בתרגיל לבין גינה דמיונית. טובה: הגינה מוסיפה 20%. קשה: הגינה מאבדת 40%. בחרו הקצאה וראו את שני התרחישים." : "צריך בדיוק 100 לסירה מחר. מצאו הקצאה שמשאירה לפחות 100 גם בתרחיש הקשה שבמשחק. זו המחשה לצורך קרוב, לא המלצה על מוצר או השקעה אמיתית." }),
      /* @__PURE__ */ jsx(Counter, { label: "אגוזים בגינה", value: n, max: 100, step: 10, onChange: change }),
      /* @__PURE__ */ jsxs("div", { className: "bl-result", children: [
        "בקופה בתרגיל: ",
        safe,
        " \xB7 בגינה: ",
        n
      ] }),
      /* @__PURE__ */ jsx("div", { className: "bl-scenarios", children: [["good", " עונה טובה", good], ["bad", " עונה קשה", bad]].map(([key, title, val]) => /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => setSeen((prev) => [.../* @__PURE__ */ new Set([...prev, String(key)])]), className: seen.includes(String(key)) ? "bl-selected" : "", children: [
        /* @__PURE__ */ jsx("b", { children: title }),
        /* @__PURE__ */ jsx("span", { children: seen.includes(String(key)) ? `${money(Number(val))} אגוזים בסוף העונה` : "פתיחת תרחיש" })
      ] }, key)) }),
      /* @__PURE__ */ jsx("p", { className: "bl-smallprint", children: "אין הטלה או סיכוי ידוע. הקופה ללא שינוי רק לפי כללי התרגיל; במציאות גם מזומן מושפע מתנאים וכוח קנייה." }),
      /* @__PURE__ */ jsx(ne2, { disabled: seen.length < 2, onClick: () => {
        if (part === 2 && bad < 100) return retry(`בעונה הקשה נשארים ${money(bad)}, פחות מ־100 שצריך מחר. נסו להפחית את החלק שיכול לרדת ולפתוח שוב את שני החלונות.`);
        pass(part === 1 ? `בדקתם גם ${money(good)} וגם ${money(bad)}. תוצאה טובה לא מבטלת תרחיש קשה, ולא מבטיחה את העונה הבאה.` : "לצורך המדויק של מחר שמרתם בתרגיל את כל המאה מחוץ לגינה המשתנה. גם זמן ארוך לא מבטל סיכון.", "discovery");
      }, children: "בודקים אם התוכנית מחזיקה" })
    ] });
  }
  function Compound({ part, pass, retry, setHear }) {
    const [year, setYear] = useState(0), [n, setN] = useState(0), [seen, setSeen] = useState(false);
    useEffect(() => {
      setHear(part === 1 && year === 2 ? ["l09-ch1-task", "l09-ch1-followup"] : [`l09-ch${part}-task`]);
    }, [part, year]);
    const value = 100 * 1.1 ** year, simple = 100 + 10 * year;
    if (part === 1) return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "מי הוסיף את האגוז ה־121?" }),
      /* @__PURE__ */ jsx("p", { children: "בכל סיבוב מתווספת עשירית מהסכום העדכני, לא מהסכום הראשון. הפעילו עד השנה השנייה, ואז בנו את התוספת שלה." }),
      /* @__PURE__ */ jsxs("div", { className: "bl-machine", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "שנה ",
          year
        ] }),
        /* @__PURE__ */ jsx("b", { children: money(value) }),
        /* @__PURE__ */ jsxs("small", { children: [
          "לעומת ",
          money(simple),
          " אם בכל שנה היו מוסיפים רק 10"
        ] })
      ] }),
      /* @__PURE__ */ jsx(ne2, { variant: "secondary", disabled: year >= 2, onClick: () => setYear(year + 1), children: "מוסיפים עשירית ומעבירים שנה" }),
      year === 2 && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("p", { children: "בתחילת השנה השנייה היו 110. כמה נוספו כדי להגיע ל־121?" }),
        /* @__PURE__ */ jsx(Counter, { label: "התוספת בשנה השנייה", value: n, max: 20, onChange: setN }),
        /* @__PURE__ */ jsx(ne2, { onClick: () => n === 11 ? pass("110 ועוד 11 הם 121. האגוז הנוסף הגיע מתוספת על התוספת הקודמת. זה מודל של 10% לשנה בלי הפקדות, משיכות, מסים או עמלות. גם חוב עשוי לגדול בריבית דריבית.") : retry("עשירית מ־110 היא 11. עשרה מהבסיס המקורי ועוד אחד מהתוספת של השנה הראשונה."), children: "פותרים את תעלומת האגוז" })
      ] })
    ] });
    const paths = [{ label: "מכונה קבועה: 10% בכל שנה", vals: [100, 110, 121, 133.1, 146.41] }, { label: "עולם דמיוני משתנה: 10%, ירידה 20%, 5%, ירידה 10%", vals: [100, 110, 88, 92.4, 83.16] }];
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "מסלול יפה אינו כדור בדולח" }),
      /* @__PURE__ */ jsx("p", { children: "הפעילו ארבע שנים. השוו את שתי המכונות, ואז בנו בעצמכם את הסכום אחרי השנה הקשה הראשונה." }),
      /* @__PURE__ */ jsx(Counter, { label: "שנים להשוואה", value: year, max: 4, onChange: setYear }),
      paths.map((p) => /* @__PURE__ */ jsxs("div", { className: "bl-path", children: [
        /* @__PURE__ */ jsx("b", { children: p.label }),
        /* @__PURE__ */ jsx("div", { children: p.vals.slice(0, year + 1).map((v, i) => /* @__PURE__ */ jsxs("span", { children: [
          "שנה ",
          i,
          ": ",
          money(v)
        ] }, i)) })
      ] }, p.label)),
      year >= 2 && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Counter, { label: "סכום אחרי עלייה בעשרה ואז ירידה בעשרים אחוזים", value: n, max: 130, step: 1, onChange: setN }),
        /* @__PURE__ */ jsx("p", { children: "מתחילים ב־100. עולה ב־10% ל־110, ואחר כך יורד ב־20% מתוך 110, כלומר ב־22." })
      ] }),
      /* @__PURE__ */ jsx(ne2, { disabled: year < 4, onClick: () => n === 88 ? pass("110 פחות 22 הם 88. אותה התחלה, שני מסלולים שונים. גם המסלול המשתנה כאן מומצא, לא תחזית. המודל הקבוע מסביר רעיון, לא יודע מה יקרה.", "discovery") : retry("אחרי השנה הראשונה יש 110. מחסרים עשרים אחוזים ממנו, שהם 22. אפשר להיעזר במבוגר או לחשב לאט."), children: "מכבים את כדור הבדולח" })
    ] });
  }
  function Spread({ part, pass, retry }) {
    const [pots, setPots] = useState([100, 0, 0]), [seen, setSeen] = useState([]), [weather, setWeather] = useState(false);
    const total = pots.reduce((a, b) => a + b, 0), after = part === 1 ? pots[0] * 0.5 + pots[1] + pots[2] : total * 0.7, key = pots.join("-");
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: part === 1 ? "שלוש גינות, תלות אחת פחות" : "הבצורת שלא מדלגת על אף גינה" }),
      /* @__PURE__ */ jsx("p", { children: part === 1 ? "חלקו 100 בין שלוש גינות דמיוניות. קלף העונה פוגע רק בגינה הראשונה ומוריד חצי מהערך שלה. בדקו שתי חלוקות שונות." : "הפעם הבצורת פוגעת בשלוש הגינות ומורידה 30% מכל אחת. בנו חלוקה ובדקו. יותר גינות לא מבטיחות רווח." }),
      /* @__PURE__ */ jsx("div", { className: "bl-jar-grid", children: pots.map((n, i) => /* @__PURE__ */ jsxs("div", { className: "bl-jar", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx(ItemIcon, { kind: "גינה" }),
          " גינה ",
          i + 1
        ] }),
        /* @__PURE__ */ jsx(Counter, { label: `אגוזים בגינה ${i + 1}`, value: n, max: 100, step: 10, onChange: (v) => {
          setPots(pots.map((x2, j) => i === j ? v : x2));
          setWeather(false);
        } }),
        weather && /* @__PURE__ */ jsxs("b", { children: [
          "אחרי: ",
          money(n * (part === 1 ? i === 0 ? 0.5 : 1 : 0.7))
        ] })
      ] }, i)) }),
      /* @__PURE__ */ jsxs("div", { className: "bl-result", children: [
        "חולקו ",
        total,
        " מתוך 100. ",
        total !== 100 ? `צריך ${total < 100 ? "להוסיף" : "להסיר"} ${Math.abs(100 - total)}.` : weather ? `אחרי העונה: ${money(after)} בסך הכול.` : "החלוקה מוכנה לבדיקה."
      ] }),
      /* @__PURE__ */ jsxs(ne2, { variant: "secondary", onClick: () => {
        if (total !== 100) return retry("חלקו מאה בדיוק, בלי ליצור או להעלים אגוזים.");
        setWeather(true);
        setSeen((prev) => [.../* @__PURE__ */ new Set([...prev, key])]);
      }, children: [
        "פותחים קלף ",
        part === 1 ? "פגיעה בגינה הראשונה" : "בצורת משותפת"
      ] }),
      /* @__PURE__ */ jsx(ne2, { disabled: !weather || part === 1 && seen.length < 2, onClick: () => pass(part === 1 ? "השוויתם חלוקות. פחות תלות בגינה הראשונה יכולה להפחית פגיעה מקומית. לא בחרנו תיק מומלץ, ולא ראינו את כל הסיכונים." : "אחרי ירידה של 30% בכל הגינות נשארים 70 מתוך 100, בכל חלוקה. פיזור לא מבטל אירוע משותף.", "discovery"), children: part === 1 && seen.length < 2 ? "כעת משנים חלוקה ובודקים שוב" : "מספרים מה הפיזור שינה ומה לא" })
    ] });
  }
  function Basket({ part, pass, retry, setHear }) {
    const [price, setPrice] = useState(10), [qty, setQty] = useState(0), [seen, setSeen] = useState([]), [caseN, setCaseN] = useState(0), [revealed, setRevealed] = useState(false), [title, setTitle] = useState(false), [done, setDone] = useState(false);
    useEffect(() => {
      const ids = [`l11-ch${part}-task`];
      if (part === 2) {
        if (caseN === 1) ids.push("l11-ch2-case2");
        if (revealed) ids.push(caseN === 0 ? "l11-ch2-reveal1" : "l11-ch2-reveal2");
        if (title) ids.push("l11-ch2-headlines");
      }
      setHear(ids);
    }, [part, caseN, revealed, title]);
    if (part === 1) {
      const rest = 100 - qty * price;
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("h3", { children: "סל אחד, מאה אגוזים, מחיר אחר" }),
        /* @__PURE__ */ jsx("p", { children: "הכניסו לסל כמה מחברות שלמות שאפשר לקנות ב־100. אחרי שבודקים במחיר 10, המחיר ישתנה ל־20. הסכום נשאר זהה." }),
        /* @__PURE__ */ jsxs("div", { className: "bl-result", children: [
          "מחיר למחברת: ",
          price,
          " \xB7 בסל: ",
          qty,
          " \xB7 יתרה: ",
          rest
        ] }),
        /* @__PURE__ */ jsx(Counter, { label: "מחברות בסל", value: qty, max: 12, onChange: setQty }),
        /* @__PURE__ */ jsx(NutPile, { n: qty, max: 12 }),
        /* @__PURE__ */ jsx(ne2, { onClick: () => {
          if (rest < 0) return retry("הסל יקר ממאה. הורידו מחברות עד שלא חסר כסף.");
          if (rest >= price) return retry("בתרגיל הזה רוצים לבדוק את הכמות המרבית. נשאר מספיק לעוד מחברת.");
          if (price === 10) {
            setPrice(20);
            setQty(0);
            retry("עשר מחברות במאה. עכשיו כל מחברת עולה עשרים. בנו סל חדש.");
          } else pass("מאה אגוזים קונים חמש במקום עשר. מספר האגוזים לא השתנה, אבל כוח הקנייה למחברות ירד. אין כאן חובה להוציא את כל הכסף במציאות.");
        }, children: "בודקים את הסל" })
      ] });
    }
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "חדר החדשות של היער" }),
      /* @__PURE__ */ jsx("p", { children: "אנחנו עורכים כותרות לפי ראיות, לא לפי בהלה. פתחו כל תיק, ואז תקנו את הכותרת כך שתגיד רק מה שאפשר ללמוד ממנו." }),
      /* @__PURE__ */ jsxs("div", { className: "bl-news", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "תיק ",
          caseN + 1,
          " מתוך 2"
        ] }),
        /* @__PURE__ */ jsx("h4", { children: caseN === 0 ? "מחיר צעצוע בודד השתנה" : "דוגמה רחבה יותר, עדיין לא מדד רשמי" }),
        /* @__PURE__ */ jsx(ne2, { variant: "secondary", onClick: () => setRevealed(true), children: "פותחים תיק נתונים דמיוניים" }),
        revealed && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("p", { children: caseN === 0 ? "צעצוע אחד עלה מ־10 ל־15. מחירי מחברות ופירות לא השתנו בדוגמה." : "בסל דמיוני מייצג לתרגיל, מחירי פריטים רבים עלו בממוצע לאורך שנה. בפועל צריך לבדוק איך סל ונתונים נמדדו." }),
          /* @__PURE__ */ jsx("p", { className: title ? "bl-corrected" : "bl-sensational", children: title ? caseN === 0 ? "צעצוע אחד התייקר. זה לבדו לא מוכיח אינפלציה." : "עלייה רחבה במחירים לאורך זמן מתאימה לרעיון האינפלציה. זו המחשה, לא מדידה אמיתית." : "כל הכסף נעלם! צעצוע אחד מוכיח הכול!" }),
          /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setTitle(!title), children: title ? "להחזיר לטיוטה" : "עורכים כותרת לפי התיק" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(ne2, { disabled: !revealed || !title, onClick: () => {
        if (caseN === 0) {
          setCaseN(1);
          setRevealed(false);
          setTitle(false);
          retry("הפרדנו מחיר אחד מהכללה. עכשיו נפתח דוגמה של הרבה מחירים לאורך זמן.");
        } else pass("מחיר בודד אינו מספיק כדי לקבוע שיש אינפלציה. בודקים עלייה ברמת המחירים הכללית לאורך זמן ואת איכות המדידה.", "discovery");
      }, children: "מאשרים לפרסום במשחק בלבד" })
    ] });
  }

function Final({ part, pass, retry }) {
    const [music, setMusic] = useState(false), [food, setFood] = useState(false), [decor, setDecor] = useState(false), [surprise, setSurprise] = useState(false), [explain, setExplain] = useState(false), [spoken, setSpoken] = useState([false, false, false]);
    const extras = (music ? 8 : 0) + (food ? 12 : 0) + (decor ? 6 : 0), base = surprise ? 55 : 50, left = 100 - base - 20 - extras;
    if (part === 1) return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "מועצת חגיגת החורף" }),
      /* @__PURE__ */ jsx("p", { children: "100 אגוזי משחק. מקום וציוד עולים 50, שומרים 20 לעתיד ורזרבה של לפחות 10. בחרו תוספות כרצונכם, ואז פתחו קלף שינוי. אין בחירה אחת שכולם צריכים לאהוב." }),
      /* @__PURE__ */ jsxs("div", { className: "bl-receipt", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "מקום וציוד" }),
          /* @__PURE__ */ jsx("b", { children: base })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "קופה לעתיד" }),
          /* @__PURE__ */ jsx("b", { children: "20" })
        ] }),
        [{ s: "מוזיקה, 8", v: music, f: setMusic }, { s: "כיבוד, 12", v: food, f: setFood }, { s: "קישוטים, 6", v: decor, f: setDecor }].map((x2) => /* @__PURE__ */ jsxs("button", { type: "button", className: x2.v ? "bl-selected" : "", onClick: () => x2.f(!x2.v), children: [
          x2.v ? "✓" : "○",
          " ",
          x2.s
        ] }, x2.s)),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "רזרבה שנשארה" }),
          /* @__PURE__ */ jsx("b", { className: left < 10 ? "bl-over" : "", children: left })
        ] })
      ] }),
      /* @__PURE__ */ jsx(ne2, { variant: "secondary", disabled: surprise, onClick: () => {
        setSurprise(true);
        setExplain(false);
      }, children: surprise ? "מחיר המקום והציוד עלה בחמישה" : "פותחים קלף: שינוי קטן בדרך" }),
      /* @__PURE__ */ jsx("button", { type: "button", className: `bl-rule ${explain ? "bl-selected" : ""}`, onClick: () => setExplain(!explain), children: "אחרי שסיימנו לשנות: סיפרנו בקול מה בחרנו ועל מה ויתרנו. זה סימון עצמי בלבד." }),
      /* @__PURE__ */ jsx(ne2, { onClick: () => {
        if (!surprise) return retry("עוד לא בדקנו שינוי בתוכנית. פתחו את קלף השינוי.");
        if (left < 10) return retry(`נשארו ${left} לרזרבה, פחות מעשרה. אפשר להסיר תוספת, לצמצם או לבחור חגיגה פשוטה יותר.`);
        if (!explain) return retry("הסבירו בקול מה בחרתם, מה לא בחרתם ולמה, ואז סמנו. אין שיפוט אוטומטי של הנימוק.");
        pass(`התוכנית המעודכנת משאירה ${left} לרזרבה ועוד 20 לעתיד. בחירה ונימוק יכולים להיות שונים בין ילדים. מותר לעדכן תוכנית. עד כאן שילבנו חשבון, שיקול דעת ושיחה. בטעות אפשר פשוט לנסות שוב.`, "changed");
      }, children: "פותחים את החגיגה" })
    ] });
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("h3", { children: "משפט הכוח והמסע הבא" }),
      /* @__PURE__ */ jsx("p", { children: "מיקה פוגשת הצעה שהיא לא מבינה. לא בוחרים תשובה מרשימה. מתרגלים שיחה קצרה בקול, לבד או עם מבוגר. אין הקלטה, והסימון שלכם." }),
      ["אומרים: רגע, אני לא מבין או מבינה. אפשר להסביר שוב במילים פשוטות?", "שואלים: מה המחיר הכולל, מה הסיכון, והאם צריך להחליט עכשיו? לא עושים עסקה אמיתית.", "מספרים על החלטה לא כספית אחת: מה בחרתי, על מה ויתרתי ומה אנסה אחרת."].map((s, i) => /* @__PURE__ */ jsxs("button", { type: "button", className: `bl-rule ${spoken[i] ? "bl-selected" : ""}`, onClick: () => setSpoken(spoken.map((v, j) => i === j ? !v : v)), children: [
        /* @__PURE__ */ jsx("b", { children: spoken[i] ? "✓ ניסינו" : "○ ננסה" }),
        /* @__PURE__ */ jsx("span", { children: s })
      ] }, s)),
      /* @__PURE__ */ jsx(ne2, { disabled: !spoken.every(Boolean), onClick: () => pass("לדעת לשאול ולהאט זו יכולת, לא חולשה. סיימתם את תרגול המועצה. אין כאן אישור הבנה אוטומטי, ולכן שיחה עם מבוגר עוזרת לבדוק מה באמת לקחנו מהדרך.", "complete"), children: "לוקחים את משפט הכוח אל החיים" })
    ] });
  }

function GamesCore({ id: id2, part, onPass, onContinue, nextLabel, alreadyDone }) {
    const { react, say } = useBalut();
    const [feedback, setFeedback] = useState(""), [passed, setPassed] = useState(false), [hearClips, setHearClips] = useState([]);
    const pass = (text, clip = "success") => {
      setFeedback(text);
      setPassed(true);
      onPass();
      react(text, clip, "happy");
    };
    const retry = (text) => {
      setFeedback(text);
      react(text, "retry", "thinking");
    };
    const props = { part, pass, retry, setHear: setHearClips };
    return /* @__PURE__ */ jsxs("section", { className: "bl-game", "aria-label": `אתגר ${id2}.${part}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "bl-game-top", children: [
        /* @__PURE__ */ jsxs("span", { className: "bl-tag", children: [
          "אתגר ",
          id2,
          ".",
          part
        ] }),
        /* @__PURE__ */ jsx("span", { children: passed ? "✓ התנסינו ובדקנו" : "בונים \xB7 מנסים \xB7 משנים" }),
        /* @__PURE__ */ jsx(HearAll, { label: "השמעת השאלה", clips: hearClips.length ? hearClips : [`l${String(id2).padStart(2, "0")}-ch${part}-task`] })
      ] }),
      id2 === 1 ? /* @__PURE__ */ jsx(Pack, { ...props }) : id2 === 2 ? /* @__PURE__ */ jsx(Shop, { ...props }) : id2 === 3 ? /* @__PURE__ */ jsx(Save, { ...props }) : id2 === 4 ? /* @__PURE__ */ jsx(Budget, { ...props }) : id2 === 5 ? /* @__PURE__ */ jsx(Advert, { ...props }) : id2 === 6 ? /* @__PURE__ */ jsx(Stall, { ...props }) : id2 === 7 ? /* @__PURE__ */ jsx(Interest, { ...props }) : id2 === 8 ? /* @__PURE__ */ jsx(Garden, { ...props }) : id2 === 9 ? /* @__PURE__ */ jsx(Compound, { ...props }) : id2 === 10 ? /* @__PURE__ */ jsx(Spread, { ...props }) : id2 === 11 ? /* @__PURE__ */ jsx(Basket, { ...props }) : /* @__PURE__ */ jsx(Final, { ...props }),
      feedback && /* @__PURE__ */ jsxs("div", { className: `bl-feedback ${passed ? "bl-pass" : ""}`, role: "status", children: [
        /* @__PURE__ */ jsx("b", { children: passed ? "עלה חדש ביומן היער" : "בודקים עוד צעד" }),
        /* @__PURE__ */ jsx("p", { children: feedback }),
        passed && /* @__PURE__ */ jsx(ne2, { onClick: onContinue, children: nextLabel || "לאתגר הבא" })
      ] }),
      !feedback && alreadyDone && /* @__PURE__ */ jsxs("div", { className: "bl-feedback bl-pass", role: "status", children: [
        /* @__PURE__ */ jsx("p", { children: "כבר השלמתם את האתגר הזה. אפשר לשחק שוב או להמשיך." }),
        /* @__PURE__ */ jsx(ne2, { onClick: onContinue, children: nextLabel || "לאתגר הבא" })
      ] }),
      /* @__PURE__ */ jsxs("details", { className: "bl-hint", children: [
        /* @__PURE__ */ jsx("summary", { children: "פותחים רמז קטן" }),
        /* @__PURE__ */ jsx("p", { children: hints[id2 - 1][part - 1] })
      ] })
    ] });
  }

const hints = [["ביום חם מים חשובים. במזג אוויר קר מעיל חשוב. אותו פריט יכול להחליף תפקיד.", "יש מספיק אגוזים רק לכרטיס אחד. הוויתור הוא הבילוי שלא נבחר באותו הזמן."], ["חלקו שווה: שנים עשר בשלוש הם ארבעה לכל מחברת.", "לשש מחברות צריך שתי חבילות קטנות או חבילה ענקית אחת. השוו גם את כל המחיר ואת העודף שלא ישמש."], ["חסר ארבעים וחמישה. כל צעד מוסיף חמישה.", "שמונה שבועות עם תוספת ועוד שבוע בלי תוספת הם תשעה שבועות שעברו, אבל רק חמישים וחמישה בקופה."], ["ארבעים פחות עשרים ושישה משאירים ארבעה עשר. אוכל מהבית לא עולה אגוזי משחק.", "כניסה ונסיעה עלו בשניים כל אחת. עכשיו הבסיס הוא שלושים, ולפחות ארבעה צריכים להישאר."], ["שלוש שורות מזרזות או מבטיחות אהדה. המחיר הוא מידע, שאפשר עדיין לבדוק.", "קודם עוצרים. לא ממלאים פרטים. פונים למבוגר שסומכים עליו לפני כל המשך."], ["אחרי שמונה מכירות יש ארבעים. העבירו שישה עשר לקופת החומרים.", "התרגול כאן לא מציע לפתוח דוכן אמיתי. אפשר לתרגל בקול, בלי לפנות לאיש."], ["עשרה ריבועים מתוך מאה. בחמישים, עשירית היא חמישה.", "בדקו גם תוספת וגם ירידה. אלו תרחישים מומצאים, לא סיכויי התרחשות."], ["שני החלונות חשובים: גם טוב וגם קשה. אפשר לשנות הקצאה ולבדוק מחדש.", "כשצריך מאה מחר, כל ירידה בחלק שבגינה יכולה להשאיר פחות ממאה."], ["אחרי מאה ועשרה, עשירית היא אחד עשר. מאה ועשרה ועוד אחד עשר הם מאה עשרים ואחד.", "אחרי עלייה של עשרה אחוזים וירידה של עשרים אחוזים: מאה, מאה ועשרה, שמונים ושמונה."], ["סכום שלושת העציצים צריך להיות מאה. נסו חלוקה אחרת ובדקו שוב.", "בצורת משותפת בתרגיל מורידה שלושים אחוזים מכל עציץ. גם חלוקה לשלושה משאירה בסך הכול שבעים."], ["מאה חלקי עשרים הם חמש מחברות. אין חובה להוציא את כל הסכום בכל מצב.", "מחיר אחד לא מתאר את רמת המחירים הכללית. בדוגמה רחבה יותר צריך עדיין לבדוק מה נמדד ולאורך איזה זמן."], ["הבסיס חמישים, לעתיד עשרים, לרזרבה לפחות עשרה. נשארו עד עשרים לתוספות.", "התרגול בקול אינו מוקלט או נבדק. מסמנים רק מה שבאמת ניסיתם, ואפשר לבקש עזרה."]];

export default function Games(props){ return <GamesCore {...props} />; }
export { hints };
