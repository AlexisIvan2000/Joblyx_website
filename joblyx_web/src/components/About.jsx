import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useLanguage } from "../i18n/useLanguage";

export function About() {
  const sectionRef = useScrollAnimation("fade-up", 0);
  const card1Ref = useScrollAnimation("fade-up", 150);
  const card2Ref = useScrollAnimation("fade-up", 300);
  const card3Ref = useScrollAnimation("fade-up", 450);
  const { t } = useLanguage();

  return (
    <section id="a-propos" className="about">
      <div className="about__container">
        <div ref={sectionRef} className="about__header animate-on-scroll">
          <span className="section__badge">{t.aboutBadge}</span>
          <h2 className="section__title">
            {t.aboutTitle1}
            <span className="text--teal">{t.aboutTitle2}</span>
          </h2>
          <p className="section__subtitle">
            {t.aboutSubtitle}
            <strong>{t.aboutSubtitleBold}</strong>.
          </p>
        </div>

        <div className="about__grid">
          <div ref={card1Ref} className="about__card animate-on-scroll">
            <div className="about__card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div>
              <h3 className="about__card-title">{t.aboutCard1Title}</h3>
              <p className="about__card-text">{t.aboutCard1Text}</p>
            </div>
          </div>

          <div ref={card2Ref} className="about__card animate-on-scroll">
            <div className="about__card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div>
              <h3 className="about__card-title">{t.aboutCard2Title}</h3>
              <p className="about__card-text">{t.aboutCard2Text}</p>
            </div>
          </div>

          <div ref={card3Ref} className="about__card animate-on-scroll">
            <div className="about__card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>
            <div>
              <h3 className="about__card-title">{t.aboutCard3Title}</h3>
              <p className="about__card-text">{t.aboutCard3Text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
