import { useCallback, useEffect, useState } from "react";
import { cleanUrlPath, mergeHistoryMp, type MpHistoryState } from "../historyState";
import { HISTORY_SLIDES } from "../data/historySlides";

const SLIDE_COUNT = HISTORY_SLIDES.length;

export const HISTORY_NAV_EVENT = "mp-navigate-section";

function parseSlideIndexFromHash(): number {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw.startsWith("3rdPage")) return 0;
  const sub = raw.split("/")[1];
  if (!sub) return 0;
  const byId = HISTORY_SLIDES.findIndex((s) => s.id === sub);
  if (byId >= 0) return byId;
  const n = parseInt(sub, 10);
  if (!Number.isNaN(n) && n >= 1 && n <= SLIDE_COUNT) return n - 1;
  return 0;
}

function initialSlideIndex(): number {
  const raw = window.location.hash.replace(/^#/, "");
  if (raw.startsWith("3rdPage")) return parseSlideIndexFromHash();
  const sid = (window.history.state as MpHistoryState | null)?.mp?.historySlide;
  if (sid) {
    const byId = HISTORY_SLIDES.findIndex((s) => s.id === sid);
    if (byId >= 0) return byId;
  }
  return 0;
}

function historySectionVisibleInFullpage(): boolean {
  const fullpage = document.getElementById("fullpage");
  const historyEl = document.getElementById("3rdPage");
  if (!fullpage || !historyEl) return false;
  const r = fullpage.getBoundingClientRect();
  const h = historyEl.getBoundingClientRect();
  return h.top < r.bottom && h.bottom > r.top;
}

export function SectionHistory() {
  const [index, setIndex] = useState(initialSlideIndex);

  const setSlide = useCallback((nextIndex: number) => {
    const next = ((nextIndex % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT;
    setIndex(next);
    window.history.replaceState(
      mergeHistoryMp({ anchor: "3rdPage", historySlide: HISTORY_SLIDES[next].id }),
      "",
      cleanUrlPath()
    );
  }, []);

  const goPrev = useCallback(() => setSlide(index - 1), [setSlide, index]);
  const goNext = useCallback(() => setSlide(index + 1), [setSlide, index]);

  useEffect(() => {
    const syncFromHistory = () => {
      const st = (window.history.state as MpHistoryState | null)?.mp;
      if (!st || st.anchor !== "3rdPage") return;
      if (st.historySlide) {
        const byId = HISTORY_SLIDES.findIndex((s) => s.id === st.historySlide);
        if (byId >= 0) setIndex(byId);
      } else {
        setIndex(0);
      }
    };
    window.addEventListener("popstate", syncFromHistory);
    return () => window.removeEventListener("popstate", syncFromHistory);
  }, []);

  useEffect(() => {
    const onMenuNav = (e: Event) => {
      if ((e as CustomEvent<{ anchor: string }>).detail?.anchor === "3rdPage") {
        setSlide(0);
      }
    };
    window.addEventListener(HISTORY_NAV_EVENT, onMenuNav as EventListener);
    return () => window.removeEventListener(HISTORY_NAV_EVENT, onMenuNav as EventListener);
  }, [setSlide]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!historySectionVisibleInFullpage()) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  return (
    <section className="section section-history" id="3rdPage" data-nav-anchor="3rdPage">
      <div
        className="history-scroller"
        role="region"
        aria-roledescription="carousel"
        aria-label="History of Diamond Way Buddhism in New York"
      >
        <div className="history-carousel">
          <button
            type="button"
            className="history-nav history-nav-prev"
            aria-label="Previous slide"
            onClick={goPrev}
          >
            <span aria-hidden="true">‹</span>
          </button>

          <div className="history-viewport">
            <div className="history-track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {HISTORY_SLIDES.map((slide, i) => (
                <div
                  key={slide.id}
                  className="history-slide"
                  id={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${SLIDE_COUNT}`}
                  aria-hidden={i !== index}
                >
                  <div className="intro">
                    <img className="imgslider" src={slide.imageSrc} alt={slide.imageAlt} />
                    <p className="captions" dangerouslySetInnerHTML={{ __html: slide.captionHtml }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="history-nav history-nav-next"
            aria-label="Next slide"
            onClick={goNext}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>

        <div className="history-dots" role="tablist" aria-label="Slides">
          {HISTORY_SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              className={`history-dot${i === index ? " history-dot-active" : ""}`}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
