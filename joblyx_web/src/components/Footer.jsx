import React from "react";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__left">
         <h3>Légal</h3>        
         <p>Conditions générales d'utilisation (CGU)</p>   
         <p>Politique de confidentialité</p>
        </div>
        <p className="footer__copy">
          &copy; 2026 Joblyx. Tous droits réservés.
        </p>
        <div className="footer__right">
         <h3>Contacts</h3>
            <p>Email : support@joblyx.com</p>
         <h3>Suivez nous </h3>
         <a href="https://www.linkedin.com/company/joblyx/" alt= "LinkedIn Joblyx">
          <img
              src="/assets/images/linkeldin_logo.svg"
              alt="Suivez-nous sur LinkedIn"
            />
         </a>

        </div>
      </div>
    </footer>
  );
}
