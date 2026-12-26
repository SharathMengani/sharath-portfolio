"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";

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

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolio-theme") as Theme | null;
      return saved === "light" ? "light" : "dark";
    }
    return "dark";
  });
  const [ripple, setRipple] = useState<{
    x: number;
    y: number;
    active: boolean;
    targetTheme: Theme;
  } | null>(null);

  // Synchronize on mount and theme update
  useEffect(() => {
    try {
      document.documentElement.setAttribute("data-theme", theme);
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      } else {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // Fallback
    }
  }, [theme]);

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
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}
