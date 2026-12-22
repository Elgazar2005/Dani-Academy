import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { ar as arLocale, enUS } from "date-fns/locale";

// Date formatter that follows the current language.
export function useFmt() {
  const { i18n } = useTranslation();
  const locale = i18n.language === "ar" ? arLocale : enUS;
  return (date, pattern = "EEE, MMM d") => format(date, pattern, { locale });
}
