"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import gsap from "gsap";
import { FiMenu, FiX, FiFileText } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeContext";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const navRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleNavLinkEnter = (event: MouseEvent<HTMLAnchorElement>) => {
    gsap.to(event.currentTarget, { y: -2, duration: 0.22, ease: "power2.out" });
  };

  const handleNavLinkLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    gsap.to(event.currentTarget, { y: 0, duration: 0.22, ease: "power2.out" });
  };

  const handleCtaEnter = (event: MouseEvent<HTMLAnchorElement>) => {
    gsap.to(event.currentTarget, { scale: 1.07, duration: 0.25, ease: "back.out(2)" });
  };

  const handleCtaLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    gsap.to(event.currentTarget, { scale: 1, duration: 0.25, ease: "power2.out" });
  };

  /* ── scroll-aware style ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── entrance animations ── */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(navRef);

      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(navRef.current, { y: -84, opacity: 0, duration: 0.9 })
        .from(q(".nav-logo"), { x: -28, opacity: 0, duration: 0.65 }, "-=0.45")
        .from(q(".nav-link"), { y: -18, opacity: 0, duration: 0.55, stagger: 0.08 }, "-=0.35")
        .from(q(".nav-cta"), { x: 24, opacity: 0, duration: 0.55 }, "-=0.35");
    }, navRef);

    return () => ctx.revert();
  }, []);

  /* ── mobile drawer animation ── */
  useEffect(() => {
    if (!mobileRef.current) return;
    if (open) {
      gsap.fromTo(
        mobileRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.38, ease: "power3.out" }
      );
      gsap.from(mobileRef.current.querySelectorAll(".mobile-link"), {
        x: -20, opacity: 0, stagger: 0.07, duration: 0.3, ease: "power2.out", delay: 0.1,
      });
    } else {
      gsap.to(mobileRef.current, {
        height: 0, opacity: 0, duration: 0.28, ease: "power2.in",
      });
    }
  }, [open]);

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? isDark
            ? "rgba(9, 9, 11, 0.88)"
            : "rgba(250, 250, 250, 0.88)"
          : isDark
            ? "rgba(9, 9, 11, 0.60)"
            : "rgba(250, 250, 250, 0.60)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: scrolled
          ? isDark
            ? "1px solid rgba(255, 255, 255, 0.08)"
            : "1px solid rgba(0, 0, 0, 0.08)"
          : isDark
            ? "1px solid rgba(255, 255, 255, 0.04)"
            : "1px solid rgba(0, 0, 0, 0.04)",
        boxShadow: scrolled
          ? isDark
            ? "0 8px 32px rgba(0,0,0,0.4)"
            : "0 8px 32px rgba(0,0,0,0.06)"
          : "none",
      }}
    >
      {/* ── desktop bar ── */}
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        {/* logo */}
        <a href="#" className="nav-logo flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-md flex items-center justify-center font-mono font-bold text-xs bg-zinc-900 text-zinc-100 border border-white/10 shadow-inner group-hover:border-indigo-500/40 transition-colors">
            SM
          </div>
          <span className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
            Sharath Chandra <span className="text-zinc-500 font-normal">/ Senior Frontend</span>
          </span>
        </a>

        {/* desktop links */}
        <nav className="relative hidden md:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
              onMouseEnter={handleNavLinkEnter}
              onMouseLeave={handleNavLinkLeave}
            >
              {link.label}
            </a>
          ))}
          <span aria-hidden="true" className="nav-indicator" />
        </nav>

        {/* desktop CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href="/Sharath_Chandra_Mengani_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-medium bg-zinc-900 text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 transition-all shadow-sm"
          >
            <FiFileText size={13} className="text-zinc-400" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="nav-cta inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-950 hover:bg-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)] transition-all hover:scale-[1.02]"
            onMouseEnter={handleCtaEnter}
            onMouseLeave={handleCtaLeave}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            Get In Touch
          </a>
        </div>

        {/* mobile actions */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="text-zinc-300 p-2 rounded-lg bg-zinc-900 border border-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {/* ── mobile drawer ── */}
      <div
        ref={mobileRef}
        inert={!open}
        className="md:hidden overflow-hidden bg-[#09090b]/95 border-b border-white/10"
        style={{ height: 0, opacity: 0 }}
      >
        <div
          className="px-6 py-4 flex flex-col gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-link nav-link text-sm py-1.5 text-zinc-400 hover:text-zinc-100 font-medium"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-white/[0.06]">
            <div className="flex items-center justify-between py-1 text-xs font-mono text-zinc-400">
              <span>Theme Mode</span>
              <ThemeToggle showLabel />
            </div>
            <a
              href="/Sharath_Chandra_Mengani_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-link inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-mono font-medium bg-zinc-900 text-zinc-200 border border-white/10"
            >
              <FiFileText size={14} className="text-zinc-400" />
              <span>View Resume (PDF)</span>
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mobile-link inline-flex justify-center px-4 py-2.5 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-950"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
