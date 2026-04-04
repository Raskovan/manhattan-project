import type { NavAnchor } from "./data/nav";

export type MpHistoryState = {
  mp?: {
    anchor?: NavAnchor;
    /** History carousel slide id (e.g. from `historySlides`) */
    historySlide?: string;
  };
};

export function cleanUrlPath(): string {
  return `${window.location.pathname}${window.location.search}`;
}

/** Read `#section` / `#3rdPage/slideId` once for old bookmarks; caller replaces URL without hash. */
export function readLegacyHash(): { anchor: NavAnchor; historySlide?: string } | null {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw) return null;
  const [main, ...rest] = raw.split("/");
  if (!main) return null;
  const anchor = main as NavAnchor;
  const slide = rest.length > 0 ? rest.join("/") : undefined;
  return slide !== undefined ? { anchor, historySlide: slide } : { anchor };
}

/** Merge into current `history.state` (preserve foreign keys some runtimes add). */
export function mergeHistoryMp(partial: NonNullable<MpHistoryState["mp"]>): MpHistoryState {
  const raw = window.history.state;
  const prev = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const prevMp = (prev as MpHistoryState).mp ?? {};
  return { ...prev, mp: { ...prevMp, ...partial } };
}
