import React from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export function About() {
  const titleRef = useScrollAnimation("fade-up", 0);
  const highlightRef = useScrollAnimation("fade-up", 100);
  const textRef = useScrollAnimation("fade-up", 200);
  const listRef = useScrollAnimation("fade-left", 300);

  return (
    <section id="About" className="about_section">
      <h2 ref={titleRef} className="section_title animate-on-scroll">
        À propos
      </h2>
      <p ref={highlightRef} className="highlight_text animate-on-scroll">
        Joblyx est un coach de carrière intelligent conçu pour combler le fossé
        entre votre profil et les attentes du marché.
      </p>
      <p ref={textRef} className="animate-on-scroll">
        Né de la volonté d'apporter de la rigueur scientifique à la recherche
        d'emploi, Joblyx utilise une approche <strong>hybride unique</strong>.
        Nous combinons la précision chirurgicale du NLP (Natural Language
        Processing) avec <strong>SpaCy</strong> pour l'extraction des
        compétences, et la puissance de l'IA générative pour le coaching
        personnalisé.
      </p>
      <ul ref={listRef} className="about_features animate-on-scroll">
        <li>
          <strong>Fiabilité :</strong> Une architecture robuste validée par
          des tests unitaires
        </li>
        <li>
          <strong>Sécurité :</strong> Vos données sont protégées par des
          politiques de sécurités (RLS) strictes
        </li>
      </ul>
    </section>
  );
}
