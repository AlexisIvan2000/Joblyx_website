import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <h3>Documentation</h3>
          <Link to="/conditions-utilisation" className="footer__link">
            Conditions d'utilisation
          </Link>
          <Link to="/politiques-confidentialité" className="footer__link">
            Politique de confidentialité
          </Link>
        </div>
        <p className="footer__copy">
          &copy; 2026 Joblyx. Tous droits réservés.
        </p>
        <div className="footer__right">
          <h3>Contacts</h3>
          <p>Email : <strong>support@joblyx.com</strong></p>
          <h3>Suivez nous</h3>
          <a href="https://www.linkedin.com/company/joblyx/" target="_blank" rel="noopener noreferrer">
            <img
              src="/assets/images/linkedin_logo.svg"
              alt="Suivez-nous sur LinkedIn"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
