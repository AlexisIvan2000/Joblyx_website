import React from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export function Download() {
  const titleRef = useScrollAnimation("fade-up", 0);
  const textRef = useScrollAnimation("fade-up", 100);
  const buttonRef = useScrollAnimation("scale-in", 200);

  return (
    <section id="Download" className="download_section">
      <h2 ref={titleRef} className="animate-on-scroll">
        Commencez dès maintenant
      </h2>
      <p ref={textRef} className="animate-on-scroll">
        Gratuit et disponible sur Android
      </p>
      <div ref={buttonRef} className="download_buttons animate-on-scroll">
        <a href="#" className="store-button">
          <img
            src="/assets/images/google_play_store.svg"
            alt="Télécharger sur Google Play Store"
          />
        </a>
      </div>
    </section>
  );
}
