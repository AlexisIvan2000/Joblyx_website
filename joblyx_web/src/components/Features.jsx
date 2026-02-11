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
      title: "Extraction des compétences",
      description:
        "SpaCy et son PhraseMatcher réalisent une extraction chirurgicale des compétences. Identifiez vos Skill Gaps avec des données factuelles.",
      icon: "skills.svg",
      tech: "SpaCy / Python",
    },
    {
      title: "Audit de CV intelligent",
      description:
        "L'IA analyse votre CV par rapport à l'offre d'emploi et vous donne des conseils concrets pour passer les ATS et séduire les recruteurs.",
      icon: "audit_cv.svg",
      tech: "GenAI / Prompt Engineering",
    },
    {
      title: "Préparation d'entretien",
      description:
        "Questions probables, réponses suggérées et conseils stratégiques générés à partir de votre CV et de l'offre ciblée.",
      icon: "interview.svg",
      tech: "GenAI / Prompt Engineering",
    },
  ];

  return (
    <section id="Features" className="features">
      <div className="features__container">
        <div ref={headerRef} className="features__header animate-on-scroll">
          <span className="section__badge">Fonctionnalités</span>
          <h2 className="section__title">
            Tout ce qu'il faut pour
            <span className="text--teal"> décrocher le poste</span>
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
