import { useState, useEffect } from "react";
import { LanguageContext } from "./context";
import { fr } from "./fr";
import { en } from "./en";

const translations = { fr, en };

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("joblyx_lang") || "fr";
  });

  useEffect(() => {
    localStorage.setItem("joblyx_lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang];
  const toggleLang = () => setLang(lang === "fr" ? "en" : "fr");

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
