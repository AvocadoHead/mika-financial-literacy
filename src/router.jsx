// ניתוב hash פשוט - עובד בכל אחסון סטטי
import React, { useEffect, useState } from "react";

export function useRoute() {
  const read = () => {
    const h = window.location.hash.replace(/^#/, "") || "/";
    return h;
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export function navigate(to) { window.location.hash = to; }

export function Link({ to, children, className = "", ...rest }) {
  return <a href={`#${to}`} className={className} {...rest}>{children}</a>;
}
