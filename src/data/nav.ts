export type NavAnchor =
  | "firstPage"
  | "secondPage"
  | "3rdPage"
  | "4thPage"
  | "lastPage";

export const NAV_ITEMS: { anchor: NavAnchor; label: string }[] = [
  { anchor: "secondPage", label: "ABOUT" },
  { anchor: "3rdPage", label: "HISTORY" },
  { anchor: "4thPage", label: "SIGN UP" },
  { anchor: "lastPage", label: "SUPPORT US" },
];
