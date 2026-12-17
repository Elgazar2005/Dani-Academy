import { createContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";


const THEMES = ["light", "dark"];

export const ThemeContext = createContext(null);
export function ThemeProvider({ children }) {
  const [storedTheme, setTheme] = useLocalStorage("dan-academy-theme", "Light");
  const theme = THEMES.includes(storedTheme) ? storedTheme : "Light";
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  const toggletheme = () => setTheme(theme === "dark" ? "light" : "dark");
  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggletheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
