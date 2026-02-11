import React, { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">
        <a href="#" className="logo_content">
          <span className="app_name">Joblyx</span>
        </a>
        <nav className="nav_links">
          <a href="#About" className="nav_link">
            À propos
          </a>
          <a href="#Features" className="nav_link">
            Fonctionnalités
          </a>
          <a href="#Download" className="nav_link nav_link--cta">
            Télécharger
          </a>
        </nav>
      </div>
    </header>
  );
}
