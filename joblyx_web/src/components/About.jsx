import React from "react";

export function About() {
  return (
    <section id="About" className="about_section">
      <h2 className="section_title">À propos</h2>
      <p className="highlight_text">
        Joblyx est un coach de carrière intelligent conçu pour combler le fossé
        entre votre profil et les attentes du marché.
      </p>
      <p>
        Né de la volonté d'apporter de la rigueur scientifique à la recherche
        d'emploi, Joblyx utilise une approche <strong>hybride unique</strong>.
        Nous combinons la précision chirurgicale du NLP (Natural Language
        Processing) avec <strong>SpaCy</strong> pour l'extraction des
        compétences, et la puissance de l'IA générative pour le coaching
        personnalisé.
      </p>
      <ul className="about_features">
        <li>
          <strong>Fiabilité :</strong>Une architecture robuste validée par 
          des tests unitaires
        </li>
        <li>
          <strong>Sécurité :</strong>Vos données sont protégées par des
          politiques de sécurités (RLS) strictes
        </li>
      </ul>
    </section>
  );
}
