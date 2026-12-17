import { useContext } from "react";
import { LanguageContext } from "../contexts/LanguageContext";

export default function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === null) {
    throw Error("useLanguage must be used inside a LanguageProvider");
  } else {
    return context;
  }
}
