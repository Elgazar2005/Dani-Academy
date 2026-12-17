import useTheme from "./hooks/useTheme";
import useLanguage from "./hooks/useLanguage";

function App() {
  const { theme, toggletheme } = useTheme();
  const { language, direction, toggleLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-light-background p-8 text-light-text dark:bg-dark-background dark:text-dark-text">
      <div className="mx-auto max-w-md rounded-xl border border-light-border bg-light-card p-6 dark:border-dark-border dark:bg-dark-card">
        <h1 className="text-2xl font-bold text-brand dark:text-brand-dark">
          Dan Academy
        </h1>

        <p className="mt-2 text-light-muted dark:text-dark-muted">
          theme: {theme} | language: {language} | dir: {direction}
        </p>

        <div className="mt-4 flex gap-3">
          <button
            onClick={toggletheme}
            className="rounded-lg bg-brand px-4 py-2 text-white hover:bg-brand-hover"
          >
            Toggle theme
          </button>
          <button
            onClick={toggleLanguage}
            className="rounded-lg border border-light-border px-4 py-2 hover:bg-light-hover dark:border-dark-border dark:hover:bg-dark-hover"
          >
            Toggle language
          </button>
        </div>

        <p className="mt-4 border-s-4 border-brand ps-4">
          هذا نص عربي للتجربة / English test text
        </p>
      </div>
    </div>
  );
}

export default App;
