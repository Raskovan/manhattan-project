import { useCallback } from "react";
import { publicAsset } from "../publicAsset";
import type { NavAnchor } from "../data/nav";
import { NAV_ITEMS } from "../data/nav";

type HeaderProps = {
  activeAnchor: NavAnchor;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavigate: (anchor: NavAnchor) => void;
  onCloseMenu: () => void;
};

export function Header({ activeAnchor, menuOpen, onToggleMenu, onNavigate, onCloseMenu }: HeaderProps) {
  const onNavClick = useCallback(
    (e: React.MouseEvent, anchor: NavAnchor) => {
      e.preventDefault();
      onNavigate(anchor);
      onCloseMenu();
    },
    [onNavigate, onCloseMenu]
  );

  return (
    <header id="header">
      <nav className="menu">
        <span className="mplogo">
          <a href={import.meta.env.BASE_URL} onClick={(e) => onNavClick(e, "firstPage")}>
            <img src={publicAsset("imgs/mplogo.svg")} alt="The Manhattan Project" />
          </a>
        </span>
        <a
          className={`toggle-nav${menuOpen ? " open" : ""}`}
          href="#"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={(e) => {
            e.preventDefault();
            onToggleMenu();
          }}
        >
          &#9776;
        </a>
        <ul className={menuOpen ? "menu-open" : ""}>
          {NAV_ITEMS.map(({ anchor, label }) => (
            <li key={anchor} className={activeAnchor === anchor ? "active" : ""}>
              <a href={import.meta.env.BASE_URL} onClick={(e) => onNavClick(e, anchor)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
