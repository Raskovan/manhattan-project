import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { SectionAbout } from "./components/SectionAbout";
import { SectionHero } from "./components/SectionHero";
import { HISTORY_NAV_EVENT, SectionHistory } from "./components/SectionHistory";
import { SectionSignup } from "./components/SectionSignup";
import { SectionSupport } from "./components/SectionSupport";
import type { NavAnchor } from "./data/nav";

const SECTION_ANCHORS: NavAnchor[] = ["firstPage", "secondPage", "3rdPage", "4thPage", "lastPage"];

const OBSERVED_SECTION_IDS: { id: string; anchor: NavAnchor }[] = [
  { id: "firstPage", anchor: "firstPage" },
  { id: "secondPage", anchor: "secondPage" },
  { id: "3rdPage", anchor: "3rdPage" },
  { id: "4thPage", anchor: "4thPage" },
  { id: "lastPage", anchor: "lastPage" },
];

function scrollToAnchor(anchor: NavAnchor) {
  const root = document.getElementById("fullpage");
  const el = document.getElementById(anchor);
  if (!root || !el) return;

  /* Align section top to scrollport top (scrollIntoView + scroll-padding left a gap above) */
  const top =
    root.scrollTop + (el.getBoundingClientRect().top - root.getBoundingClientRect().top);
  root.scrollTo({ top, behavior: "smooth" });
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<NavAnchor>("firstPage");

  const onNavigate = useCallback((anchor: NavAnchor) => {
    scrollToAnchor(anchor);
    window.history.pushState(null, "", `#${anchor}`);
    window.dispatchEvent(new CustomEvent(HISTORY_NAV_EVENT, { detail: { anchor } }));
  }, []);

  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, "");
    const main = raw.split("/")[0] as NavAnchor;
    if (main && SECTION_ANCHORS.includes(main)) {
      requestAnimationFrame(() => scrollToAnchor(main));
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const raw = window.location.hash.replace(/^#/, "");
      const main = raw.split("/")[0] as NavAnchor;
      if (main && SECTION_ANCHORS.includes(main)) {
        scrollToAnchor(main);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        const domId = visible?.target.id;
        if (!domId) return;
        const row = OBSERVED_SECTION_IDS.find((o) => o.id === domId);
        if (row) setActiveAnchor(row.anchor);
      },
      { root: null, threshold: [0.35, 0.5, 0.65] }
    );

    OBSERVED_SECTION_IDS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="fb-root" />
      <Header
        activeAnchor={activeAnchor}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onCloseMenu={() => setMenuOpen(false)}
        onNavigate={onNavigate}
      />
      <div className="fullpage-root" id="fullpage">
        <SectionHero />
        <SectionAbout />
        <SectionHistory />
        <SectionSignup />
        <SectionSupport />
      </div>
    </>
  );
}
