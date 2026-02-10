import React from "react";

export function Header() {
  return (
    <header className="header">
      <div className="logo_content">
        <img src="/assets/images/joblyx_logo.png" alt="Logo" className="logo" />
        <h1 className="app_name">Joblyx</h1>
      </div>
      <nav className="nav_links">
        <a href="#About" className="nav_link">
          À propos
        </a>
        <a href="#Features" className="nav_link">
          Fonctionnalités
        </a>
        <a href="#Download" className="nav_link">
          Télécharger
        </a>
      </nav>
    </header>
  );
}
