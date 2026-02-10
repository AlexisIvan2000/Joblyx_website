import React from "react";

export function Features() {
  const features = [
    {
      title: "Extraction des compétences en demandes",
      description:
        "Utilisation de SpaCy et son PhraseMatcher pour une extraction chirurgicale des compétences. Identifiez vos 'Skill Gaps' avec des données factuelles, pas des suppositions.",
      icon: "skills.svg",
      tech: "SpaCy / Python",
    },

    {
      title: "Audit de CV intelligent",
      description:
        "Notre moteur utilise l'IA pour analyser votre CV par rapport à l'offre d'emploi fournie.\
        Des conseils concrets vous sont ensuite fournis pour optimiser votre CV afin qu'il soit mieux référencé par les ATS et retienne l'attention des recruteurs.",
      icon: "audit_cv.svg",
      tech: "GenAI (OpenAI) / Prompts engineering",
    },

    {
      title: "Aide à la préparation d'entretien",
      description:
        "En se basant sur votre CV et la description de l'offre d'emploi, des questions et reponses suggérées vous sont fournis ainsi que des conseils généraux pour vous préparer à l'entretien.",
      icon: "interview.svg",
      tech: "GenAI (OpenAI) / Prompts engineering",
    },
  ];
  return (
    <section id="Features" className="features_section">
      <div className="container">
        <h2 className="section_title">Fonctionnalités</h2>
        <div className="features_grid">
          {features.map((feature, index) => (
            <div key={index} className="feature_card">
              <div className="feature_icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature_tech_tag">{feature.tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
