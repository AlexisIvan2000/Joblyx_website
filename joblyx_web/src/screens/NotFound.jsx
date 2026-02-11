import React from "react";
import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__inner">
        <span className="not-found__code">404</span>
        <h1 className="not-found__title">Page introuvable</h1>
        <p className="not-found__text">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link to="/" className="not-found__link">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
