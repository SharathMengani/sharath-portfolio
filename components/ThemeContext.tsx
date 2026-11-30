"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (e?: React.MouseEvent) => void;
  setTheme: (theme: Theme) => void;
  ripple: { x: number; y: number; active: boolean; targetTheme: Theme } | null;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
  ripple: null,
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);
  const [ripple, setRipple] = useState<{
    x: number;
    y: number;
    active: boolean;
    targetTheme: Theme;
  } | null>(null);

  // Synchronize on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme") as Theme | null;
      const initial: Theme = saved === "light" ? "light" : "dark";
      setThemeState(initial);
      document.documentElement.setAttribute("data-theme", initial);
      if (initial === "dark") {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      } else {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // Fallback
    }
    setMounted(true);
  }, []);

  const applyTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("portfolio-theme", newTheme);
    } catch {
      // ignore
    }
    document.documentElement.setAttribute("data-theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = useCallback(
    (e?: React.MouseEvent) => {
      const nextTheme: Theme = theme === "dark" ? "light" : "dark";
      
      const x = e ? e.clientX : window.innerWidth - 80;
      const y = e ? e.clientY : 32;

      // Trigger animated ripple expansion
      setRipple({ x, y, active: true, targetTheme: nextTheme });
      applyTheme(nextTheme);

      setTimeout(() => {
        setRipple((prev) => (prev ? { ...prev, active: false } : null));
      }, 750);
    },
    [theme, applyTheme]
  );

  return (
    <ThemeContext.Provider
      value={{
        theme: mounted ? theme : "dark",
        toggleTheme,
        setTheme: applyTheme,
        ripple,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
