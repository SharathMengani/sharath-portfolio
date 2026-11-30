"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  FiCpu, 
  FiActivity, 
  FiLayers, 
  FiZap, 
  FiAward
} from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { value: "5+", label: "Years Exp", detail: "2020 – Present", color: "text-zinc-100", dot: "bg-emerald-400" },
  { value: "20+", label: "Prod Builds", detail: "FinTech, AI & SaaS", color: "text-zinc-100", dot: "bg-indigo-400" },
  { value: "60 FPS", label: "Render Engine", detail: "Canvas Depth Charts", color: "text-zinc-100", dot: "bg-emerald-400" },
  { value: "<50ms", label: "Socket Latency", detail: "Continuous Feeds", color: "text-zinc-100", dot: "bg-sky-400" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRevealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Apple-style text scrub: words illuminate as you scroll ──
      if (textRevealRef.current) {
        const lines = textRevealRef.current.querySelectorAll(".apple-reveal-line");
        gsap.fromTo(
          lines,
          { opacity: 0.2, y: 10 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.25,
            ease: "power2.out",
            scrollTrigger: {
              trigger: textRevealRef.current,
              start: "top 80%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      }

      // ── Bento Grid cards smooth scrub reveal ──
      const cards = gsap.utils.toArray<HTMLElement>(".bento-item");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 45, opacity: 0.25, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "center 45%",
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-28 px-6 bg-[#09090b] text-zinc-100 relative overflow-hidden">
      {/* ── Background Subtle Glow & Grid Accent ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[160px] rounded-full" />
        <div className="absolute inset-0 bg-dot-pattern opacity-20 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* ── Apple-Style Scrubbed Feature Statement ── */}
        <div ref={textRevealRef} className="mb-16 max-w-4xl">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-indigo-400 mb-3">
            Core Engineering Philosophy
          </p>
          <div className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.18] space-y-1">
            <div className="apple-reveal-line text-zinc-100 transition-colors">
              Architected for extreme throughput.
            </div>
            <div className="apple-reveal-line text-zinc-400 transition-colors">
              Engineered for sub-millisecond precision.
            </div>
            <div className="apple-reveal-line text-zinc-500 transition-colors">
              Built for high-concurrency production scale.
            </div>
          </div>
        </div>

        {/* ── Section Header ── */}
        <div className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 mb-2">
            Engineering Profile
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50">
            About & Core Architecture
          </h2>
          <p className="text-zinc-400 mt-2 max-w-xl text-sm leading-relaxed">
            Architecting resilient, high-concurrency web applications across FinTech, decentralized trading, and real-time voice AI systems.
          </p>
        </div>

        {/* ── Asymmetrical Bento Grid (gap-4) with GSAP ScrollTrigger ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Bento Card 1: Executive Narrative (Span 2) */}
          <div className="bento-item md:col-span-2 p-8 premium-card rounded-2xl flex flex-col justify-between will-change-transform">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300">
                  <FiCpu className="text-indigo-400" />
                  <span>Senior Frontend & Reactive Systems</span>
                </div>

                {/* Micro Career Timeline Trajectory */}
                <div className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-950 border border-white/[0.06] text-[11px] font-mono text-zinc-400">
                  <span className="text-zinc-300">2020: CoinEarth</span>
                  <span className="text-zinc-600">➔</span>
                  <span className="text-indigo-300 font-medium">2025: ChatBucket</span>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-3 tracking-tight">
                5+ Years Engineering Scalable, Low-Latency Web Systems
              </h3>

              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                I am <span className="text-zinc-100 font-medium">Sharath Chandra Mengani</span>, a Senior Frontend Developer with 5+ years of experience (2020–Present) engineering high-performance FinTech, Crypto, AI, and SaaS applications.
              </p>

              <p className="text-zinc-400 text-sm leading-relaxed">
                Specialized in modern reactive architecture using <span className="text-zinc-200 font-medium">React.js, Next.js (App Router, SSR/SSG), Angular, and TypeScript</span>, with proven expertise in low-latency CEX/DEX trading terminals with real-time order books, enterprise multi-tenant AI conversational & voice agent dashboards, WebSocket streaming, state management (<span className="text-zinc-200">Redux, Zustand, NgRx</span>), and measurable runtime performance optimization (60 FPS rendering, bundle tree-shaking, list virtualization). Expanding into full-stack workflows (<span className="text-zinc-200">Node.js, Express, PostgreSQL, CI/CD</span>).
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400 font-mono">
              <span className="flex items-center gap-2">
                <FiAward className="text-zinc-400" />
                <span>B.Tech in Mechanical Engineering — CMR Technical Campus, JNTUH (2018)</span>
              </span>
              <div className="flex items-center gap-3">
                <span className="text-zinc-500">Hyderabad, India</span>
                <a
                  href="/Sharath_Chandra_Mengani_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-900 border border-white/10 text-indigo-300 hover:text-white transition-colors"
                >
                  <span>Resume (PDF)</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Monospace Metrics (Span 1) */}
          <div className="bento-item p-8 premium-card rounded-2xl flex flex-col justify-between will-change-transform">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300 mb-5">
                <FiActivity className="text-emerald-400" />
                <span>Production Metrics</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="p-3.5 rounded-xl bg-zinc-900/60 border border-white/[0.06] hover:border-white/15 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-mono font-bold text-zinc-100 tracking-tight">
                        {s.value}
                      </div>
                      <span className={`w-1.5 h-1.5 rounded-full ${s.dot} animate-pulse`} />
                    </div>
                    <div className="text-xs font-mono text-zinc-300 mt-1 font-medium">
                      {s.label}
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">
                      {s.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-4 border-t border-white/[0.06] text-xs text-zinc-500 font-mono flex items-center justify-between">
              <span>Benchmarked under load</span>
              <span className="text-emerald-400 flex items-center gap-1">● Verified</span>
            </div>
          </div>

          {/* Bento Card 3: CEX & DEX Trading Terminals */}
          <div className="bento-item p-6 premium-card rounded-2xl flex flex-col justify-between will-change-transform">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300">
                  <FiZap size={18} className="text-amber-400" />
                </div>
                {/* Mini Depth Meter Visualizer */}
                <div className="flex items-end gap-1 h-5 px-2 py-0.5 bg-zinc-950 rounded border border-white/[0.04]">
                  <span className="w-1 h-2 bg-emerald-400/80 rounded-[1px]" />
                  <span className="w-1 h-4 bg-emerald-400 rounded-[1px]" />
                  <span className="w-1 h-3 bg-emerald-400/60 rounded-[1px]" />
                  <span className="w-1 h-3 bg-rose-400/60 rounded-[1px]" />
                  <span className="w-1 h-5 bg-rose-400 rounded-[1px]" />
                </div>
              </div>

              <h4 className="text-base font-bold text-zinc-100 mb-2">
                CEX & DEX Trading Terminals
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Engineered high-frequency order book viewers, continuous sub-100ms WebSocket tickers, depth-of-market visuals, and TradingView charting without UI thread bottlenecks.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500 flex items-center justify-between">
              <span>React • Sockets • Canvas</span>
              <span className="text-emerald-400">60 FPS</span>
            </div>
          </div>

          {/* Bento Card 4: AI Conversational & Voice Agents */}
          <div className="bento-item p-6 premium-card rounded-2xl flex flex-col justify-between will-change-transform">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300">
                  <FiLayers size={18} className="text-indigo-400" />
                </div>
                {/* Mini Soundwave Waveform */}
                <div className="flex items-center gap-0.5 h-5 px-2 py-0.5 bg-zinc-950 rounded border border-white/[0.04]">
                  <span className="w-0.5 h-2 bg-indigo-400 animate-soundwave" style={{ animationDelay: "0.1s" }} />
                  <span className="w-0.5 h-4 bg-indigo-400 animate-soundwave" style={{ animationDelay: "0.2s" }} />
                  <span className="w-0.5 h-3 bg-indigo-400 animate-soundwave" style={{ animationDelay: "0.3s" }} />
                  <span className="w-0.5 h-5 bg-indigo-400 animate-soundwave" style={{ animationDelay: "0.4s" }} />
                  <span className="w-0.5 h-2 bg-indigo-400 animate-soundwave" style={{ animationDelay: "0.5s" }} />
                </div>
              </div>

              <h4 className="text-base font-bold text-zinc-100 mb-2">
                Conversational Voice AI
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Architected bidirectional audio streaming consoles with STT/TTS models, live telemetry waveforms, autonomous agent routing, and human-agent handoff queues.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500 flex items-center justify-between">
              <span>Next.js • STT/TTS Worklets</span>
              <span className="text-indigo-400">Bidirectional</span>
            </div>
          </div>

          {/* Bento Card 5: Embeddable Widgets & Full-Stack Extensions */}
          <div className="bento-item p-6 premium-card rounded-2xl flex flex-col justify-between will-change-transform">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300">
                  <FiCpu size={18} className="text-emerald-400" />
                </div>
                {/* Mini Topology Node Badge */}
                <div className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 bg-zinc-950 rounded border border-white/[0.04]">
                  SDK ➔ Next.js Control Plane
                </div>
              </div>

              <h4 className="text-base font-bold text-zinc-100 mb-2">
                Multi-Tenant Architecture
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Built isolated Super Admin consoles, zero-style-leak embeddable chat widgets, and automated GitHub Actions CI/CD workflows alongside Node.js and PostgreSQL.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500 flex items-center justify-between">
              <span>Next.js App Router • CI/CD</span>
              <span className="text-emerald-400">Isolated RBAC</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
