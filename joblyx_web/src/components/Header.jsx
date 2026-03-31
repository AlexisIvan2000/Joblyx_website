import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showScrolled = scrolled || !isHome;
  const sectionHref = (hash) => (isHome ? `#${hash}` : `/#${hash}`);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>

      <header className={`header ${showScrolled ? "header--scrolled" : ""}`}>
        <div className="header__inner">
          <Link to="/" className="logo_content" aria-label="Joblyx">
            <span className="app_name">Joblyx</span>
          </Link>

          <button
            className={`header__hamburger ${menuOpen ? "header__hamburger--open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`nav_links ${menuOpen ? "nav_links--open" : ""}`}
            aria-label="Navigation"
          >
            <a
              href={sectionHref("a-propos")}
              className="nav_link"
              onClick={() => setMenuOpen(false)}
            >
              {t.navAbout}
            </a>
            <a
              href={sectionHref("fonctionnalites")}
              className="nav_link"
              onClick={() => setMenuOpen(false)}
            >
              {t.navFeatures}
            </a>
            <a
              href={sectionHref("telecharger")}
              className="nav_link nav_link--cta"
              onClick={() => setMenuOpen(false)}
            >
              {t.navDownload}
            </a>
            <button
              className="nav_link lang-toggle"
              onClick={() => {
                toggleLang();
                setMenuOpen(false);
              }}
              aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
            >
              {lang === "fr" ? "EN" : "FR"}
            </button>
          </nav>

          {menuOpen && (
            <div
              className="header__backdrop"
              onClick={() => setMenuOpen(false)}
            />
          )}
        </div>
      </header>
    </>
  );
}
