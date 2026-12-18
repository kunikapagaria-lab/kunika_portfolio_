import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { useAnchorScroll } from "../lib/useAnchorScroll";
import SayHiModal from "./SayHiModal";
import ThemeToggle from "./ThemeToggle";

const SECTION_IDS = ["home", "work", "about", "skills"];
const LINKS = [
  { label: "home", href: "#home", id: "home" },
  { label: "work", href: "#work", id: "work" },
  { label: "about", href: "#about", id: "about" },
  { label: "skills", href: "#skills", id: "skills" },
];

export default function Nav() {
  const { site } = usePortfolioData();
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const handleAnchorClick = useAnchorScroll();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const linkClass = (id: string) =>
    `font-body text-sm uppercase tracking-widest ${
      onHome && active === id ? "font-bold underline underline-offset-4" : "text-muted hover:text-text-primary"
    }`;

  const renderLink = (link: (typeof LINKS)[number], extraClass = "") =>
    onHome ? (
      <a
        key={link.href}
        href={link.href}
        onClick={(e) => {
          handleAnchorClick(e, link.id);
          setMenuOpen(false);
        }}
        className={`${linkClass(link.id)} ${extraClass}`}
      >
        {link.label}
      </a>
    ) : (
      <Link key={link.href} to={`/${link.href}`} onClick={() => setMenuOpen(false)} className={`${linkClass(link.id)} ${extraClass}`}>
        {link.label}
      </Link>
    );

  const nameClass = "font-display text-2xl sm:text-3xl tracking-wide truncate";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg border-b-2 border-stroke">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 md:px-10 py-3 md:py-5 flex items-center justify-between gap-3">
        {onHome ? (
          <a href="#home" onClick={(e) => handleAnchorClick(e, "home")} className={nameClass}>
            {site.name}
          </a>
        ) : (
          <Link to="/#home" className={nameClass}>
            {site.name}
          </Link>
        )}

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10 shrink-0">
          <nav className="flex gap-6 lg:gap-12">{LINKS.map((l) => renderLink(l))}</nav>
          <span className="w-px h-5 bg-stroke" />
          <div className="flex items-center gap-4">
            <a href={site.cvUrl} target="_blank" rel="noreferrer" className="tag-bar tag-bar-outline text-xs px-3 py-1.5">
              cv ↓
            </a>
            <SayHiModal buttonClassName="tag-bar tag-bar-outline text-xs px-3 py-1.5" label="write me →" />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile: name + CV + menu on one row */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <a href={site.cvUrl} target="_blank" rel="noreferrer" className="tag-bar tag-bar-outline text-xs px-3 py-1.5">
            cv ↓
          </a>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="w-9 h-9 flex items-center justify-center border-2 border-stroke bg-bg"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="md:hidden border-t-2 border-stroke bg-bg px-4 sm:px-6 py-4 flex flex-col gap-4">
          <nav className="flex flex-col gap-4">{LINKS.map((l) => renderLink(l, "py-1"))}</nav>
          <div className="flex items-center gap-3 pt-3 border-t border-stroke">
            <SayHiModal buttonClassName="tag-bar tag-bar-outline text-xs px-3 py-1.5" label="write me →" />
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
