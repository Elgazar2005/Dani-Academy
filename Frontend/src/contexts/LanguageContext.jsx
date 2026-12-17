import { createContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import useLocalStorage from "../hooks/useLocalStorage";

const LANGUAGES = ["en", "ar"];

// eslint-disable-next-line react-refresh/only-export-components
export const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const { i18n } = useTranslation();
  const [storedLanguage, setLanguage] = useLocalStorage(
    "dan-academy-language",
    "en",
  );

  const language = LANGUAGES.includes(storedLanguage) ? storedLanguage : "en";
  const direction = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction, i18n]);

  const toggleLanguage = () => setLanguage(language === "ar" ? "en" : "ar");

  return (
    <LanguageContext.Provider
      value={{ language, direction, setLanguage, toggleLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
