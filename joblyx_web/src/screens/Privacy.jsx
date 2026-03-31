import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useLanguage } from "../i18n/useLanguage";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

function PrivacyCard({ number, title, children, highlight, icon, delay }) {
  const ref = useScrollAnimation("fade-up", delay);

  return (
    <section
      ref={ref}
      className={`terms__card animate-on-scroll ${
        highlight ? "terms__card--highlight" : ""
      }`}
    >
      <div className="terms__card-top">
        <div className="terms__card-icon">{icon}</div>
        <span className="terms__card-number">{number}</span>
      </div>
      <h2 className="terms__card-title">{title}</h2>
      <div className="terms__card-divider" />
      <div className="terms__card-text">{children}</div>
    </section>
  );
}

export function Privacy() {
  const { t } = useLanguage();

  return (
    <>
    <Header />
    <div className="terms" id="main-content">
      <header className="terms__top">
        <div className="terms__top-inner">
          <div className="terms__top-text">
            <span className="section__badge">{t.termsBadge}</span>
            <h1 className="terms__top-title">{t.privacyTitle}</h1>
            <p className="terms__top-date">{t.privacyDate}</p>
          </div>
        </div>
      </header>

      <main className="terms__main">
        <div className="terms__grid">
          <PrivacyCard
            number="01"
            title={t.privacyCard1Title}
            delay={0}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            }
          >
            <p>{t.privacyCard1Intro}</p>
            <ul className="terms__list">
              {t.privacyCard1Items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </PrivacyCard>

          <PrivacyCard
            number="02"
            title={t.privacyCard2Title}
            delay={100}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
              </svg>
            }
          >
            {t.privacyCard2Text}{" "}
            <strong>{t.privacyCard2Bold}</strong>
          </PrivacyCard>

          <PrivacyCard
            number="03"
            title={t.privacyCard3Title}
            highlight
            delay={200}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            }
          >
            {t.privacyCard3Text}
          </PrivacyCard>

          <PrivacyCard
            number="04"
            title={t.privacyCard4Title}
            highlight
            delay={300}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
              </svg>
            }
          >
            {t.privacyCard4Text}
          </PrivacyCard>
        </div>
      </main>
    </div>
    <Footer />
    </>
  );
}
