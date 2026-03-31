import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useLanguage } from "../i18n/useLanguage";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

function TermsCard({ number, title, children, highlight, icon, delay }) {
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
      <p className="terms__card-text">{children}</p>
    </section>
  );
}

export function Terms() {
  const { t } = useLanguage();

  return (
    <>
    <Header />
    <div className="terms" id="main-content">
      <header className="terms__top">
        <div className="terms__top-inner">
          <div className="terms__top-text">
            <span className="section__badge">{t.termsBadge}</span>
            <h1 className="terms__top-title">{t.termsTitle}</h1>
            <p className="terms__top-date">{t.termsDate}</p>
          </div>
        </div>
      </header>

      <main className="terms__main">
        <div className="terms__grid">
          <TermsCard
            number="01"
            title={t.termsCard1Title}
            delay={0}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            }
          >
            {t.termsCard1Text}
          </TermsCard>

          <TermsCard
            number="02"
            title={t.termsCard2Title}
            delay={100}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            }
          >
            {t.termsCard2Text}
          </TermsCard>

          <TermsCard
            number="03"
            title={t.termsCard3Title}
            highlight
            delay={200}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            }
          >
            {t.termsCard3Text}
          </TermsCard>

          <TermsCard
            number="04"
            title={t.termsCard4Title}
            highlight
            delay={300}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            }
          >
            {t.termsCard4Text}
          </TermsCard>
        </div>
      </main>
    </div>
    <Footer />
    </>
  );
}
