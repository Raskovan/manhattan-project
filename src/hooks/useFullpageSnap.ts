import { useEffect, useRef } from "react";

const FULLPAGE_ID = "fullpage";
/** Fire snap almost as soon as scrolling pauses (scrollend still wins when supported) */
const SCROLL_SETTLE_MS = 14;
/** Section shorter than this × viewport = “short” strip; always snap to nearer boundary on settle */
const SHORT_PAGE_FRAC = 3.05;
/** For tall sections: snap when this close to a boundary (fraction of viewport) */
const SNAP_ZONE_FRAC = 0.88;

let suppressSnapUntil = 0;

/** Call before menu/hash scrollIntoView so we don’t fight smooth scroll */
export function suppressFullpageSnap(ms: number) {
  suppressSnapUntil = Date.now() + ms;
}

function topInScroller(el: HTMLElement, scroller: HTMLElement): number {
  return el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
}

function maybeSnap(scroller: HTMLElement) {
  if (Date.now() < suppressSnapUntil) return;

  const sections = Array.from(scroller.querySelectorAll<HTMLElement>(":scope > .section"));
  if (sections.length === 0) return;

  const st = scroller.scrollTop;
  const vh = scroller.clientHeight;
  const threshold = Math.max(56, vh * SNAP_ZONE_FRAC);
  const maxScroll = Math.max(0, scroller.scrollHeight - vh);

  const tops = sections.map(s => topInScroller(s, scroller));

  let i = sections.length - 1;
  for (let j = 0; j < sections.length; j++) {
    const t = tops[j];
    const nextT = j + 1 < sections.length ? tops[j + 1] : Number.POSITIVE_INFINITY;
    if (st >= t && st < nextT) {
      i = j;
      break;
    }
  }

  const top = tops[i];
  const nextStart = i + 1 < sections.length ? tops[i + 1] : null;

  let target: number | null = null;

  if (nextStart != null) {
    const sectionSpan = nextStart - top;
    const dTop = st - top;
    const dNext = nextStart - st;
    const shortPage = sectionSpan <= vh * SHORT_PAGE_FRAC;

    if (shortPage) {
      target = dTop < dNext ? top : nextStart;
    } else if (Math.min(dTop, dNext) < threshold) {
      target = dTop < dNext ? top : nextStart;
    }
  } else {
    const dTop = st - top;
    const dMax = maxScroll - st;
    const lastH = sections[i].offsetHeight;
    const shortLast = lastH <= vh * SHORT_PAGE_FRAC;

    if (shortLast) {
      target = dTop < dMax ? top : maxScroll;
    } else if (dTop < threshold) {
      target = top;
    } else if (dMax < threshold) {
      target = maxScroll;
    }
  }

  if (target == null) return;
  if (Math.abs(st - target) < 3) return;

  scroller.scrollTo({ top: target, behavior: "smooth" });
}

/**
 * Short sections (≤ ~3× viewport tall): always snap to top or next start when scroll pauses.
 * Taller blocks (e.g. About): only snap when near an edge (SNAP_ZONE_FRAC).
 */
export function useFullpageSnap() {
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const root = document.getElementById(FULLPAGE_ID);
    if (!root || !(root instanceof HTMLElement)) return;

    const schedule = () => {
      if (settleTimerRef.current != null) clearTimeout(settleTimerRef.current);
      settleTimerRef.current = setTimeout(() => {
        settleTimerRef.current = null;
        maybeSnap(root);
      }, SCROLL_SETTLE_MS);
    };

    const onScrollEnd = () => {
      if (settleTimerRef.current != null) {
        clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      maybeSnap(root);
    };

    root.addEventListener("scroll", schedule, { passive: true });
    root.addEventListener("scrollend", onScrollEnd, { passive: true });

    return () => {
      root.removeEventListener("scroll", schedule);
      root.removeEventListener("scrollend", onScrollEnd);
      if (settleTimerRef.current != null) clearTimeout(settleTimerRef.current);
    };
  }, []);
}
