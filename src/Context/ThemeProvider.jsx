import { useEffect, useState } from "react";
import { ThemeContext } from "./themeContext";
import { STORAGE_KEYS } from "../utils/constants";

function getSavedTheme() {
  try {
    const prefs =
      JSON.parse(localStorage.getItem(STORAGE_KEYS.preferences)) || {};
    return prefs.theme === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getSavedTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    try {
      const prefs =
        JSON.parse(localStorage.getItem(STORAGE_KEYS.preferences)) || {};
      localStorage.setItem(
        STORAGE_KEYS.preferences,
        JSON.stringify({ ...prefs, theme }),
      );
    } catch {
      localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify({ theme }));
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
