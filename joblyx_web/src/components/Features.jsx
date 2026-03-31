import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useLanguage } from "../i18n/useLanguage";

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
  const { t } = useLanguage();

  const features = [
    {
      title: t.feature1Title,
      description: t.feature1Desc,
      icon: "roadmap.svg",
      tech: t.feature1Tag,
    },
    {
      title: t.feature2Title,
      description: t.feature2Desc,
      icon: "audit_cv.svg",
      tech: t.feature2Tag,
    },
    {
      title: t.feature3Title,
      description: t.feature3Desc,
      icon: "interview.svg",
      tech: t.feature3Tag,
    },
    {
      title: t.feature4Title,
      description: t.feature4Desc,
      icon: "tracking.svg",
      tech: t.feature4Tag,
    },
  ];

  return (
    <section id="fonctionnalites" className="features">
      <div className="features__container">
        <div ref={headerRef} className="features__header animate-on-scroll">
          <span className="section__badge">{t.featuresBadge}</span>
          <h2 className="section__title">
            {t.featuresTitle1}
            <span className="text--teal">{t.featuresTitle2}</span>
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
