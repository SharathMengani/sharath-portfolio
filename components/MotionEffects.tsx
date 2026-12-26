"use client";

import { useEffect } from "react";

/**
 * Page-wide motion: reveals, card spotlight and tilt, and the active nav link.
 * Uses delegated listeners and observers, so sections only need markup hooks.
 */
export default function MotionEffects() {
  // Reveal [data-reveal] blocks the first time they scroll into view.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only hide what is still below the screen, so visible content never flashes.
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          const el = target as HTMLElement;
          observer.unobserve(el);
          el.style.opacity = "";
          Array.from(el.children).forEach((child, i) => {
            child.animate(
              [
                { opacity: 0, translate: "0 16px" },
                { opacity: 1, translate: "0 0" },
              ],
              {
                duration: 600,
                // "group" reveals three items at a time instead of one by one.
                delay: (el.dataset.reveal === "group" ? Math.floor(i / 3) : i) * 90,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                fill: "backwards",
              }
            );
          });
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    targets.forEach((el) => {
      el.style.opacity = "0";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      targets.forEach((el) => (el.style.opacity = ""));
    };
  }, []);

  // Feed the pointer position to the card under it for the spotlight.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onPointerMove = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(".premium-card, .surface-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => document.removeEventListener("pointermove", onPointerMove);
  }, []);

  // Tilt project cards toward the pointer.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = document.querySelectorAll<HTMLElement>(".project-card");
    const tilt = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${-y}`);
      card.style.setProperty("--tilt-y", `${x}`);
      card.style.setProperty("--tilt-angle", `${Math.hypot(x, y) * 7}deg`);
    };
    const reset = (e: PointerEvent) => {
      (e.currentTarget as HTMLElement).style.setProperty("--tilt-angle", "0deg");
    };

    cards.forEach((card) => {
      card.addEventListener("pointermove", tilt);
      card.addEventListener("pointerleave", reset);
    });
    return () =>
      cards.forEach((card) => {
        card.removeEventListener("pointermove", tilt);
        card.removeEventListener("pointerleave", reset);
      });
  }, []);

  // Touch screens have no hover, so play card details while the card is on screen.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) =>
          target.classList.toggle("is-active", isIntersecting)
        ),
      { threshold: 0.6 }
    );
    document.querySelectorAll(".project-card").forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  // Mark the nav link for the section crossing the middle of the screen.
  useEffect(() => {
    const visible = new Set<string>();
    const nav = document.querySelector<HTMLElement>("header nav");

    // Slide the indicator under the active link.
    const placeIndicator = () => {
      const bar = nav?.querySelector<HTMLElement>(".nav-indicator");
      if (!bar) return;
      const link = nav?.querySelector<HTMLElement>("[aria-current]");
      bar.style.opacity = link ? "1" : "0";
      if (link) {
        bar.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth / 100})`;
      }
    };
    const resizeObserver = new ResizeObserver(placeIndicator);
    if (nav) resizeObserver.observe(nav);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) visible.add(target.id);
          else visible.delete(target.id);
        });
        document.querySelectorAll("header .nav-link").forEach((link) => {
          const id = link.getAttribute("href")?.slice(1) ?? "";
          if (visible.has(id)) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
        placeIndicator();
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );

    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  return null;
}
