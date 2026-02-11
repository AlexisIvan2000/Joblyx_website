import React from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

function FeatureCard({ feature, index }) {
  const ref = useScrollAnimation("fade-up", index * 200);

  return (
    <div ref={ref} className="feature__card animate-on-scroll">
      <div className="feature__card-number">0{index + 1}</div>
      <div className="feature__card-icon">
        <img src={`/assets/images/${feature.icon}`} alt={feature.title} />
      </div>
      <h3 className="feature__card-title">{feature.title}</h3>
      <p className="feature__card-text">{feature.description}</p>
      <span className="feature__card-tag">{feature.tech}</span>
    </div>
  );
}

export function Features() {
  const headerRef = useScrollAnimation("fade-up", 0);

  const features = [
    {
      title: "Analyse du marché",
      description:
        "Entrez un titre de poste et une ville au Canada. Joblyx identifie les compétences les plus demandées à partir des offres d'emploi récentes.",
      icon: "skills.svg",
      tech: "Marché du travail",
    },
    {
      title: "Suggestions pour votre CV",
      description:
        "Téléchargez votre CV et collez une offre d'emploi. L'IA vous propose des pistes d'amélioration adaptées au poste visé.",
      icon: "audit_cv.svg",
      tech: "Optimisation CV",
    },
    {
      title: "Préparation d'entretien",
      description:
        "Recevez des questions probables, des réponses suggérées et des conseils personnalisés basés sur votre profil et l'offre ciblée.",
      icon: "interview.svg",
      tech: "Coaching IA",
    },
  ];

  return (
    <section id="fonctionnalites" className="features">
      <div className="features__container">
        <div ref={headerRef} className="features__header animate-on-scroll">
          <span className="section__badge">Fonctionnalités</span>
          <h2 className="section__title">
            Des outils pour
            <span className="text--teal"> chaque étape</span>
          </h2>
        </div>
        <div className="features__grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
