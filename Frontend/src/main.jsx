import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider as MaterialThemeProvider } from "@material-tailwind/react";
import "./i18n";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MaterialThemeProvider>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </MaterialThemeProvider>
  </StrictMode>,
);
