import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <h3>{t.footerDocumentation}</h3>
          <Link to="/conditions-utilisation" className="footer__link">
            {t.footerTerms}
          </Link>
          <Link to="/politiques-confidentialité" className="footer__link">
            {t.footerPrivacy}
          </Link>
        </div>
        <p className="footer__copy">{t.footerCopy}</p>
        <div className="footer__right">
          <h3>{t.footerContacts}</h3>
          <p>{t.footerEmail} <strong>support@joblyx.com</strong></p>
          <h3>{t.footerFollow}</h3>
          <a href="https://www.linkedin.com/company/joblyx/" target="_blank" rel="noopener noreferrer">
            <img
              src="/assets/images/linkedin_logo.svg"
              alt={t.footerLinkedInAlt}
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
