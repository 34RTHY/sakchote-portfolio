"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const KEY = "scroll:";
const PREV = "prev-path";
const HERE = "this-path";

/**
 * The key a position is stored under. Browsers with the Navigation API give every history entry
 * its own id, so two visits to the same page each remember their own position, and the id
 * survives a reload. Elsewhere the page address is the key, and the latest visit wins.
 */
function entryKey(path: string): string {
  const nav = (window as unknown as { navigation?: { currentEntry?: { key?: string } | null } }).navigation;
  const id = nav?.currentEntry?.key;
  return KEY + (id ? `${id}:` : "") + path;
}

function saved(path: string): number {
  try {
    // prefer this history entry's own position; fall back to the last one known for the page
    return Number(sessionStorage.getItem(entryKey(path)) ?? sessionStorage.getItem(KEY + path)) || 0;
  } catch {
    return 0;
  }
}

function save(path: string) {
  try {
    const y = String(Math.round(window.scrollY));
    sessionStorage.setItem(entryKey(path), y);
    sessionStorage.setItem(KEY + path, y);
  } catch {}
}

/**
 * Put the page back at `target` and hold it there briefly. The page grows as images and fonts
 * load, and the browser and Next.js each make their own attempt part-way through, so setting the
 * position once is not enough. Any input from the visitor ends the hold at once.
 */
function holdAt(target: number): () => void {
  const started = performance.now();
  let raf = 0;
  const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  const cancel = () => {
    cancelAnimationFrame(raf);
    events.forEach((e) => window.removeEventListener(e, cancel));
  };
  const hold = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const want = Math.min(target, max);
    if (Math.abs(window.scrollY - want) > 2) window.scrollTo({ top: want, behavior: "instant" });
    if (performance.now() - started < 1500) raf = requestAnimationFrame(hold);
    else cancel();
  };
  events.forEach((e) => window.addEventListener(e, cancel, { passive: true }));
  raf = requestAnimationFrame(hold);
  return cancel;
}

/**
 * Remembers where the visitor was on each page, so Back and Forward return to the exact spot,
 * instantly. The position is saved while scrolling, again at the moment of any click on a link
 * or button, and when the page is hidden, in session storage keyed by history entry.
 *
 * Next.js restores the position itself only while its in-memory history survives. This covers the
 * rest: Back after the page in between was reloaded or opened fresh, and Back or Forward onto a
 * page that had to load from scratch. It also records the previous page so BackLink can return to it.
 */
export default function ScrollMemory() {
  const pathname = usePathname();
  // True between a Back/Forward press and the page change it causes
  const traversing = useRef(false);

  useEffect(() => {
    const onPop = () => {
      traversing.current = true;
    };
    window.addEventListener("popstate", onPop);

    // A full page load reached by Back, Forward or reload. A fresh visit starts at the top.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    let cancel = () => {};
    if (nav && (nav.type === "back_forward" || nav.type === "reload") && !window.location.hash) {
      const target = saved(window.location.pathname);
      if (target) cancel = holdAt(target);
    }
    return () => {
      window.removeEventListener("popstate", onPop);
      cancel();
    };
  }, []);

  useEffect(() => {
    // Track the page before this one, for BackLink
    try {
      const last = sessionStorage.getItem(HERE);
      if (last && last !== pathname) sessionStorage.setItem(PREV, last);
      sessionStorage.setItem(HERE, pathname);
    } catch {}

    // Arrived here by Back or Forward without a page load: return to the remembered spot
    let cancel = () => {};
    if (traversing.current) {
      traversing.current = false;
      const target = saved(pathname);
      if (target && !window.location.hash) cancel = holdAt(target);
    }

    let timer = 0;
    const saveNow = () => save(pathname);
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(saveNow, 120);
    };
    // The moment of leaving: any click on a link, a button or a clickable block saves first.
    // Capture phase, so it runs before the navigation that the click starts.
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest?.("a, button, [role='button'], .lift")) saveNow();
    };
    // Start recording a moment after arrival, so the page's own settling is not saved as a position
    const arm = window.setTimeout(() => window.addEventListener("scroll", onScroll, { passive: true }), 200);
    document.addEventListener("click", onClick, true);
    window.addEventListener("pagehide", saveNow);
    return () => {
      cancel();
      window.clearTimeout(arm);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pagehide", saveNow);
    };
  }, [pathname]);

  return null;
}
