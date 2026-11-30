"use client";

import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "./ThemeContext";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export default function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      className={`relative inline-flex items-center justify-center gap-2 p-2 rounded-xl transition-all duration-300 group ${
        isDark
          ? "bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 hover:border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.15)]"
          : "bg-white/90 hover:bg-zinc-100 text-zinc-700 hover:text-zinc-950 border border-zinc-200/80 hover:border-indigo-400/50 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
      } ${className}`}
      title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {/* Dark Mode Icon (Moon) */}
        <motion.div
          initial={false}
          animate={{
            scale: isDark ? 1 : 0,
            opacity: isDark ? 1 : 0,
            rotate: isDark ? 0 : 90,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center text-indigo-400"
        >
          <FiMoon size={15} />
        </motion.div>

        {/* Light Mode Icon (Sun) */}
        <motion.div
          initial={false}
          animate={{
            scale: isDark ? 0 : 1,
            opacity: isDark ? 0 : 1,
            rotate: isDark ? -90 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center text-amber-500"
        >
          <FiSun size={15} />
        </motion.div>
      </div>

      {showLabel && (
        <span className="text-xs font-mono font-medium">
          {isDark ? "Dark" : "Light"}
        </span>
      )}
    </button>
  );
}
