import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useLanguage } from "../i18n/useLanguage";

export function Download() {
  const contentRef = useScrollAnimation("fade-up", 0);
  const buttonRef = useScrollAnimation("scale-in", 200);
  const { t } = useLanguage();

  return (
    <section id="telecharger" className="download">
      <div className="download__bg">
        <div className="download__orb download__orb--1" />
        <div className="download__orb download__orb--2" />
      </div>
      <div className="download__container">
        <div ref={contentRef} className="download__content animate-on-scroll">
          <span className="section__badge">{t.downloadBadge}</span>
          <h2 className="download__title">{t.downloadTitle}</h2>
          <p className="download__subtitle">{t.downloadSubtitle}</p>
        </div>
        <div ref={buttonRef} className="download__actions animate-on-scroll">
          <a href="https://play.google.com/store/apps/details?id=com.joblyx.app&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="download__store">
            <img
              src="/assets/images/google_play_store.svg"
              alt={t.downloadStoreAlt}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
