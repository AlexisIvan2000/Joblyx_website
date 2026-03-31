import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/useLanguage";

export function Hero() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`hero ${visible ? "hero--visible" : ""}`}>
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
      </div>

      <div className="hero__content">
        <div className="hero__text">
          <h1 className="hero__title">
            {t.heroTitle1}
            <span className="hero__title--highlight">{t.heroTitle2}</span>
          </h1>
          <p className="hero__subtitle">{t.heroSubtitle}</p>
          <div className="hero__actions">
            <a href="#telecharger" className="hero__cta">
              {t.heroCta}
            </a>
            <a href="#fonctionnalites" className="hero__cta hero__cta--outline">
              {t.heroDiscover}
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__phone">
            <div className="hero__phone-camera" />
            <img
              src="/assets/images/presentation.jpeg"
              alt={t.heroImgAlt}
              className="hero__phone-screen"
            />
            <div className="hero__phone-navbar">
              <div className="hero__phone-navbar-pill" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
