"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeContext";

export default function BackgroundEffects() {
  const { theme, ripple } = useTheme();
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const isDark = theme === "dark";

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* ── 1. Animated Radial Wave / Expanding Ripple on Theme Change ── */}
      <AnimatePresence>
        {ripple?.active && (
          <motion.div
            key={`${ripple.x}-${ripple.y}-${ripple.targetTheme}`}
            initial={{ scale: 0, opacity: 0.85 }}
            animate={{ scale: 3.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              left: ripple.x,
              top: ripple.y,
              width: "100vmax",
              height: "100vmax",
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background:
                ripple.targetTheme === "dark"
                  ? "radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, rgba(9, 9, 11, 0.95) 50%, rgba(9, 9, 11, 0.98) 100%)"
                  : "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, rgba(250, 250, 250, 0.95) 50%, rgba(250, 250, 250, 0.98) 100%)",
              zIndex: 40,
            }}
          />
        )}
      </AnimatePresence>

      {/* ── 2. Tactile Film Grain / Subtle Noise Overlay ── */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
          isDark
            ? "opacity-[0.035] mix-blend-screen contrast-150 brightness-150"
            : "opacity-[0.025] mix-blend-multiply contrast-125"
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ── 3. Interactive Cursor Spotlight (Adapts hue to theme) ── */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ease-out pointer-events-none"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          background: isDark
            ? "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, rgba(139, 92, 246, 0.03) 40%, transparent 70%)"
            : "radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, rgba(56, 189, 248, 0.03) 40%, transparent 70%)",
        }}
      />

      {/* ── 4. Floating Animated Aurora Gradient Cones (Continuous Drift) ── */}
      {/* Top Center Aurora Orb */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -35, 25, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[550px] blur-[150px] rounded-full transition-colors duration-700 pointer-events-none ${
          isDark
            ? "bg-gradient-to-b from-indigo-500/12 via-purple-500/6 to-transparent"
            : "bg-gradient-to-b from-indigo-400/14 via-sky-300/10 to-transparent"
        }`}
      />

      {/* Right Middle Aurora Orb */}
      <motion.div
        animate={{
          x: [0, -35, 40, 0],
          y: [0, 45, -30, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-[35%] right-[-10%] w-[650px] h-[650px] blur-[160px] rounded-full transition-colors duration-700 pointer-events-none ${
          isDark
            ? "bg-gradient-to-br from-indigo-600/6 via-violet-600/5 to-transparent"
            : "bg-gradient-to-br from-purple-400/10 via-sky-400/8 to-transparent"
        }`}
      />

      {/* Bottom Left Aurora Orb */}
      <motion.div
        animate={{
          x: [0, 30, -40, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.12, 0.92, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute bottom-[10%] left-[-10%] w-[700px] h-[700px] blur-[180px] rounded-full transition-colors duration-700 pointer-events-none ${
          isDark
            ? "bg-gradient-to-tr from-emerald-600/6 via-teal-600/4 to-transparent"
            : "bg-gradient-to-tr from-teal-400/10 via-indigo-300/8 to-transparent"
        }`}
      />

      {/* ── 5. Subtle Scanning Ambient Light Line ── */}
      <motion.div
        animate={{
          y: ["-10%", "110%"],
          opacity: [0, 0.15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className={`absolute left-0 right-0 h-[2px] blur-[1px] pointer-events-none ${
          isDark
            ? "bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"
            : "bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"
        }`}
      />
    </div>
  );
}
