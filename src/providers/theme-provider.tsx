"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { ThemeChoice } from "@/types/database";

interface ThemeContextType {
  theme: ThemeChoice;
  setTheme: (theme: ThemeChoice) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "adventure",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({
  children,
  defaultTheme = "adventure",
}: {
  children: ReactNode;
  defaultTheme?: ThemeChoice;
}) {
  const [theme, setThemeState] = useState<ThemeChoice>(defaultTheme);

  useEffect(() => {
    const saved = localStorage.getItem("codequest-theme") as ThemeChoice | null;
    if (saved && (saved === "adventure" || saved === "space")) {
      setThemeState(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  const setTheme = useCallback((newTheme: ThemeChoice) => {
    setThemeState(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("codequest-theme", newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "adventure" ? "space" : "adventure");
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
