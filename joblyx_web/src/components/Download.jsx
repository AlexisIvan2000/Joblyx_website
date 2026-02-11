import React from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export function Download() {
  const contentRef = useScrollAnimation("fade-up", 0);
  const buttonRef = useScrollAnimation("scale-in", 200);

  return (
    <section id="Download" className="download">
      <div className="download__bg">
        <div className="download__orb download__orb--1" />
        <div className="download__orb download__orb--2" />
      </div>
      <div className="download__container">
        <div ref={contentRef} className="download__content animate-on-scroll">
          <span className="section__badge">
            Disponible maintenant
          </span>
          <h2 className="download__title">
            Prêt à booster votre carrière ?
          </h2>
          <p className="download__subtitle">
            Gratuit sur Android. Commencez votre transformation professionnelle
            dès aujourd'hui.
          </p>
        </div>
        <div ref={buttonRef} className="download__actions animate-on-scroll">
          <a href="#" className="download__store">
            <img
              src="/assets/images/google_play_store.svg"
              alt="Télécharger sur Google Play Store"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
