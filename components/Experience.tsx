"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const experiences = [
  {
    company: "ChatBucket",
    role: "Senior Frontend Developer",
    period: "Dec 2025 – Present",
    location: "Hyderabad, India",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "WebSockets",
      "Redux",
      "Zustand",
      "STT/TTS",
    ],
    bullets: [
      {
        keyword: "AI Agent Fleets & Workflows",
        text: "Architected conversational UI for autonomous AI Chat Agents, Voice Agents, and live human handoff protocols supporting real-time transfers, active queues, and callbacks.",
      },
      {
        keyword: "Voice Streaming & Telemetry",
        text: "Built low-latency multilingual Voice Agent experiences featuring call history tracking, waveform playback, live transcript streaming, and bidirectional STT/TTS handling.",
      },
      {
        keyword: "Embeddable Widget Architecture",
        text: "Engineered customizable multi-tenant embeddable chat widgets with dynamic brand theming, launcher triggers, operating-hour logic, and automated publishing workflows.",
      },
      {
        keyword: "Performance & Auth",
        text: "Optimized initial load speeds using Next.js App Router and tree-shaking; implemented enterprise auth with OTP verification, first-time credentials, and RBAC controls.",
      },
    ],
  },
  {
    company: "CoinEarth Technologies Pvt. Ltd.",
    role: "Frontend Developer",
    period: "Oct 2020 – Dec 2025",
    location: "Hyderabad, India",
    technologies: [
      "Next.js",
      "React.js",
      "Angular",
      "TypeScript",
      "Redux",
      "Zustand",
      "NgRx",
      "WebSockets",
      "Tailwind CSS",
      "SCSS",
    ],
    bullets: [
      {
        keyword: "High-Frequency Trading UI",
        text: "Engineered production Centralized (CEX) and Decentralized (DEX) crypto exchange interfaces with live-streaming order books, real-time market depth visualization, and candlestick charts.",
      },
      {
        keyword: "Modernization & Migration",
        text: "Led frontend refactoring and migration of legacy AngularJS applications to modern Angular and Next.js, improving modularity and reusable design token adoption.",
      },
      {
        keyword: "Sub-Second WebSocket Pipelines",
        text: "Integrated low-latency WebSocket and REST APIs for continuous ticker updates, order execution states, wallet balances, and depth-of-market feeds without blocking the main UI thread.",
      },
      {
        keyword: "Rendering Optimization",
        text: "Eliminated DOM bottlenecks during extreme market volatility via code splitting, memoization, list virtualization, and decoupled state (Redux, Zustand, NgRx).",
      },
    ],
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // ── Apple-style scrubbed timeline spine ──
      if (spineRef.current && containerRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              end: "bottom 85%",
              scrub: 0.5,
            },
          }
        );
      }

      // ── Timeline card entrance scrub ──
      const cards = gsap.utils.toArray<HTMLElement>(".timeline-card-wrapper");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 35, opacity: 0.25, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 55%",
              scrub: 0.7,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="experience" className="py-28 px-6 bg-[#09090b] text-zinc-100 relative overflow-hidden">
      {/* ── Background Subtle Glow & Grid Accent ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[160px] rounded-full" />
        <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-teal-500/5 blur-[160px] rounded-full" />
        <div className="absolute inset-0 bg-grid-pattern opacity-15" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ── Section Header ── */}
        <div data-reveal className="mb-20 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 mb-2">
            Track Record
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50">
            Career Journey & Experience
          </h2>
          <p className="text-zinc-400 mt-2 max-w-xl mx-auto text-sm leading-relaxed">
            5+ years of engineering production applications across FinTech, Crypto, AI, and SaaS platforms.
          </p>
        </div>

        {/* ── Refined Timeline with GSAP ScrollTrigger Spine ── */}
        <div className="space-y-14 relative">
          
          {/* Static background spine track */}
          <div className="absolute top-0 bottom-0 left-8 md:left-1/2 -translate-x-px w-[2px] bg-white/[0.08] pointer-events-none" />

          {/* Dynamic scrubbed glowing spine */}
          <div
            ref={spineRef}
            className="absolute top-0 bottom-0 left-8 md:left-1/2 -translate-x-px w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-400 origin-top shadow-[0_0_12px_rgba(99,102,241,0.8)] pointer-events-none z-10"
          />

          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            const isCurrent = exp.period.includes("Present");
            return (
              <div
                key={exp.company}
                className={`timeline-card-wrapper relative flex flex-col md:flex-row items-start ${
                  isEven ? "md:flex-row-reverse" : ""
                } gap-8 will-change-transform`}
              >
                {/* Timeline Center Node */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#09090b] border border-white/20 flex items-center justify-center text-zinc-300 shadow-[0_0_16px_rgba(99,102,241,0.4)] z-20">
                  <span className={`w-2.5 h-2.5 rounded-full ${isCurrent ? "bg-indigo-400 animate-pulse" : "bg-zinc-400"}`} />
                </div>

                {/* Card Container */}
                <div className="ml-16 md:ml-0 md:w-1/2 md:px-8 w-full">
                  <div className="p-8 premium-card rounded-2xl group transition-all duration-300 hover:border-white/25 hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)]">
                    {/* Header Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-900 border border-white/10 text-zinc-300 flex items-center gap-1.5">
                          <FiCalendar size={12} className="text-indigo-400" />
                          {exp.period}
                        </span>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            Current
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                        <FiMapPin size={12} />
                        {exp.location}
                      </span>
                    </div>

                    <div className="flex items-start gap-3.5 mb-2">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 border ${
                        isCurrent 
                          ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-300 shadow-[0_0_12px_rgba(99,102,241,0.2)]" 
                          : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.15)]"
                      }`}>
                        {exp.company.startsWith("Chat") ? "CB" : "CE"}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-zinc-100 group-hover:text-white transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-indigo-400">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Scannable Bullets */}
                    <ul className="space-y-3 my-6">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-zinc-400 text-xs sm:text-sm leading-relaxed">
                          <FiCheckCircle size={15} className="text-indigo-400/80 mt-1 shrink-0" />
                          <span>
                            <strong className="text-zinc-200 font-semibold">{b.keyword}:</strong>{" "}
                            {b.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/20 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
