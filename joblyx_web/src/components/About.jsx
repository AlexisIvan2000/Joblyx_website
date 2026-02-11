import React from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export function About() {
  const sectionRef = useScrollAnimation("fade-up", 0);
  const card1Ref = useScrollAnimation("fade-up", 150);
  const card2Ref = useScrollAnimation("fade-up", 300);

  return (
    <section id="a-propos" className="about">
      <div className="about__container">
        <div ref={sectionRef} className="about__header animate-on-scroll">
          <span className="section__badge">À propos</span>
          <h2 className="section__title">
            Un outil conçu pour votre
            <span className="text--teal"> recherche d'emploi</span>
          </h2>
          <p className="section__subtitle">
            Joblyx vous aide à identifier les compétences recherchées sur le
            marché et à adapter votre profil grâce à des{" "}
            <strong>suggestions personnalisées</strong>.
          </p>
        </div>

        <div className="about__grid">
          <div
            ref={card1Ref}
            className="about__card animate-on-scroll"
          >
            <div className="about__card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div>
              <h3 className="about__card-title">Fiabilité</h3>
              <p className="about__card-text">
                Une application stable et performante, conçue pour vous
                fournir des analyses pertinentes à chaque utilisation.
              </p>
            </div>
          </div>

          <div
            ref={card2Ref}
            className="about__card animate-on-scroll"
          >
            <div className="about__card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div>
              <h3 className="about__card-title">Sécurité</h3>
              <p className="about__card-text">
                Vos données personnelles et vos documents sont protégés
                par des politiques de sécurité strictes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
