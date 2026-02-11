import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // On non-home pages, always show scrolled (white) header
  const showScrolled = scrolled || !isHome;

  // Anchor links: on home page use #hash, on other pages use /#hash
  const sectionHref = (hash) => (isHome ? `#${hash}` : `/#${hash}`);

  return (
    <>
      {/* Skip to content */}
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      <header className={`header ${showScrolled ? "header--scrolled" : ""}`}>
        <div className="header__inner">
          <Link to="/" className="logo_content" aria-label="Joblyx — Accueil">
            <span className="app_name">Joblyx</span>
          </Link>

          {/* Hamburger button (mobile) */}
          <button
            className={`header__hamburger ${menuOpen ? "header__hamburger--open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`nav_links ${menuOpen ? "nav_links--open" : ""}`}
            aria-label="Navigation principale"
          >
            <a
              href={sectionHref("About")}
              className="nav_link"
              onClick={() => setMenuOpen(false)}
            >
              À propos
            </a>
            <a
              href={sectionHref("Features")}
              className="nav_link"
              onClick={() => setMenuOpen(false)}
            >
              Fonctionnalités
            </a>
            <a
              href={sectionHref("Download")}
              className="nav_link nav_link--cta"
              onClick={() => setMenuOpen(false)}
            >
              Télécharger
            </a>
          </nav>

          {/* Mobile menu backdrop */}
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
