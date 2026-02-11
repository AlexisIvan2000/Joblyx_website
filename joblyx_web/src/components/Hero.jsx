import React, { useEffect, useState } from "react";

export function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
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
          <span className="hero__badge">Propulsé par l'IA</span>
          <h1 className="hero__title">
            Votre coach de carrière
            <span className="hero__title--highlight"> intelligent</span>
          </h1>
          <p className="hero__subtitle">
            Joblyx analyse le marché, identifie vos skill gaps et vous prépare
            à décrocher le poste idéal grâce au NLP et à l'IA générative.
          </p>
          <div className="hero__actions">
            <a href="#Download" className="hero__cta">
              Télécharger gratuitement
            </a>
            <a href="#Features" className="hero__cta hero__cta--outline">
              Découvrir
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__phone">
            <div className="hero__phone-camera" />
            <img
              src="/assets/whatsapp/WhatsApp Image 2026-02-10 at 7.14.36 PM (1).jpeg"
              alt="Joblyx App"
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
