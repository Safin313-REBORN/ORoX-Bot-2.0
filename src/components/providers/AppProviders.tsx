"use client";

import * as React from "react";
import { useLanguageStore } from "@/store/languageStore";

interface AppContextValue {
  theme: "dark" | "light";
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

const AppContext = React.createContext<AppContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  soundEnabled: false,
  toggleSound: () => {},
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<"dark" | "light">("dark");
  const [soundEnabled, setSoundEnabled] = React.useState(false);

  React.useEffect(() => {
    const saved = window.localStorage.getItem("orox-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(saved);
    } else {
      document.documentElement.classList.add("dark");
    }
    useLanguageStore.getState().hydrate();
  }, []);

  const toggleTheme = React.useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(next);
      window.localStorage.setItem("orox-theme", next);
      return next;
    });
  }, []);

  const toggleSound = React.useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  return (
    <AppContext.Provider
      value={{ theme, toggleTheme, soundEnabled, toggleSound }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return React.useContext(AppContext);
}
