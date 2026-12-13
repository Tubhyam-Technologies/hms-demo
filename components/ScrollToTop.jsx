"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const toTop = (behavior) => window.scrollTo({ top: 0, behavior });

// Every page opens from its top. The browser's Back button still returns to where you were,
// and links to a part of a page (/roles/#manager) still go to that part.
export default function ScrollToTop() {
  const pathname = usePathname();
  const back = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) first.current = false;
    else if (!back.current && !window.location.hash) toTop("instant");
    back.current = false;
  }, [pathname]);

  useEffect(() => {
    const onPop = () => { back.current = true; };
    // A link to the page you are already on: go smoothly back to its top.
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const u = new URL(a.href);
      if (u.origin === location.origin && u.pathname === location.pathname && !u.hash) toTop("smooth");
      else back.current = false;
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
