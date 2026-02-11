import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

function PrivacyCard({ number, title, children, highlight, icon, delay }) {
  const ref = useScrollAnimation("fade-up", delay);

  return (
    <section
      ref={ref}
      className={`terms__card animate-on-scroll ${
        highlight ? "terms__card--highlight" : ""
      }`}
    >
      <div className="terms__card-top">
        <div className="terms__card-icon">{icon}</div>
        <span className="terms__card-number">{number}</span>
      </div>
      <h2 className="terms__card-title">{title}</h2>
      <div className="terms__card-divider" />
      <div className="terms__card-text">{children}</div>
    </section>
  );
}

export function Privacy() {
  return (
    <>
    <Header />
    <div className="terms" id="main-content">
      {/* Page title */}
      <header className="terms__top">
        <div className="terms__top-inner">
          <div className="terms__top-text">
            <span className="section__badge">Documentation</span>
            <h1 className="terms__top-title">
              Politique de confidentialité
            </h1>
            <p className="terms__top-date">
              Dernière mise à jour — Février 2026
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="terms__main">
        <div className="terms__grid">
          <PrivacyCard
            number="01"
            title="Collecte des données"
            delay={0}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            }
          >
            <p>
              Nous collectons les informations que vous nous fournissez
              directement :
            </p>
            <ul className="terms__list">
              <li>Informations de profil (nom, prénom, email)</li>
              <li>Documents téléchargés (CV au format PDF ou texte)</li>
              <li>Données d'analyse générées par nos outils</li>
            </ul>
          </PrivacyCard>

          <PrivacyCard
            number="02"
            title="Utilisation de l'Intelligence Artificielle"
            delay={100}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
              </svg>
            }
          >
            Pour l'analyse des compétences (via SpaCy) et le coaching (via IA),
            vos données sont transmises via des protocoles sécurisés.{" "}
            <strong>
              Vos documents ne sont jamais utilisés pour entraîner des modèles
              d'IA tiers.
            </strong>
          </PrivacyCard>

          <PrivacyCard
            number="03"
            title="Stockage et Sécurité"
            highlight
            delay={200}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            }
          >
            Vos données sont hébergées sur des serveurs sécurisés (Supabase).
            Nous utilisons des politiques de sécurité strictes (Row Level
            Security) pour garantir que vous seul avez accès à vos documents et
            à votre historique.
          </PrivacyCard>

          <PrivacyCard
            number="04"
            title="Vos Droits"
            highlight
            delay={300}
            icon={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
              </svg>
            }
          >
            Conformément aux lois en vigueur, vous disposez d'un droit d'accès,
            de rectification et de suppression de vos données. Vous pouvez
            supprimer votre compte et toutes les données associées directement
            depuis les paramètres de l'application.
          </PrivacyCard>
        </div>
      </main>
    </div>
    <Footer />
    </>
  );
}
