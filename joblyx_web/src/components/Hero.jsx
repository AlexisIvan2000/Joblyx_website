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
          <span className="hero__badge">Disponible sur Android</span>
          <h1 className="hero__title">
            Votre assistant de
            <span className="hero__title--highlight"> recherche d'emploi</span>
          </h1>
          <p className="hero__subtitle">
            Joblyx vous aide à analyser le marché du travail, optimiser votre
            CV et préparer vos entretiens grâce à l'intelligence artificielle.
          </p>
          <div className="hero__actions">
            <a href="#telecharger" className="hero__cta">
              Télécharger gratuitement
            </a>
            <a href="#fonctionnalites" className="hero__cta hero__cta--outline">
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
