"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import type { Ad, TemplateVersion } from "./media";

/**
 * Client pieces for /swissroc: animated boards built from the final SOS Repair
 * deliverables (moodboard, five concepts, ad template), plus a wrapper that
 * starts CSS drawings (org chart, planning) when they come into view.
 * No library. Everything stays still for visitors who ask for reduced motion.
 */

function useInView<T extends Element>(threshold = 0.2, once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return [ref, inView] as const;
}

const REDUCED = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (on) => {
      const mq = window.matchMedia(REDUCED);
      mq.addEventListener("change", on);
      return () => mq.removeEventListener("change", on);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false
  );
}

/** Adds "is-in" once the block is on screen: CSS does the drawing. */
export function Stage({
  children,
  className = "",
  threshold = 0.25,
}: {
  children: ReactNode;
  className?: string;
  threshold?: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(threshold);
  return (
    <div ref={ref} className={`${className} ${inView ? "is-in" : ""}`}>
      {children}
    </div>
  );
}

/** Cycles through `count` steps while visible, every `interval` ms. */
function useCycle(count: number, interval: number, offset = 0, paused = false) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3, false);
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView || reduced || paused || count < 2) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setI((n) => (n + 1) % count);
      id = setInterval(() => setI((n) => (n + 1) % count), interval);
    }, interval + offset);
    return () => {
      clearTimeout(start);
      if (id) clearInterval(id);
    };
  }, [inView, reduced, paused, count, interval, offset]);
  return [ref, i, setI] as const;
}

const tagOf = (ad: Ad) => [ad.lang, ad.format].filter(Boolean).join(" · ");

/** One column of the five-concepts board: every version of a concept, cross-fading. */
export function ConceptColumn({
  name,
  ads,
  index,
}: {
  name: string;
  ads: Ad[];
  index: number;
}) {
  const [ref, active] = useCycle(ads.length, 1700, index * 340);
  return (
    <div
      ref={ref}
      className="sr-concept sr-pop"
      style={{ "--d": `${index * 110}ms` } as CSSProperties}
    >
      <div className="sr-xfade">
        {ads.map((ad, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={ad.n}
            src={ad.src}
            alt={i === 0 ? `${name}, ad n° ${ad.n}` : ""}
            loading="lazy"
            decoding="async"
            width={270}
            height={480}
            className={i === active ? "is-on" : ""}
          />
        ))}
        <span className="sr-chip sr-chip-corner" aria-hidden>
          {tagOf(ads[active])}
        </span>
      </div>
      <div className="flex flex-col gap-1 pt-3">
        <span className="text-[0.8rem] font-medium leading-snug">{name}</span>
        <span className="label-caps text-muted">
          <span className="text-foreground">{ads.length}</span> ads
        </span>
      </div>
    </div>
  );
}

/** A small tile that cross-fades through a few ads (used for "vie de la gamme"). */
export function XfadeTile({ ads, offset = 0, label }: { ads: Ad[]; offset?: number; label: string }) {
  const [ref, active] = useCycle(ads.length, 1500, offset);
  return (
    <div ref={ref} className="sr-xfade">
      {ads.map((ad, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={ad.n}
          src={ad.src}
          alt={i === 0 ? label : ""}
          loading="lazy"
          decoding="async"
          width={270}
          height={480}
          className={i === active ? "is-on" : ""}
        />
      ))}
    </div>
  );
}

/**
 * The ad template principle: one visual whose frame switches between 4:5 and
 * 9:16 and whose language switches FR, DE, EN. The image is always the real
 * delivered version for that language and format. The zone guides are a
 * diagram of the principle, not an original file.
 */
export function TemplateBoard({ versions }: { versions: TemplateVersion[] }) {
  // Order of the loop: FR 4:5, FR 9:16, DE 9:16, DE 4:5, EN 4:5, EN 9:16.
  const steps: Array<[TemplateVersion["lang"], TemplateVersion["format"]]> = [
    ["FR", "4:5"],
    ["FR", "9:16"],
    ["DE", "9:16"],
    ["DE", "4:5"],
    ["EN", "4:5"],
    ["EN", "9:16"],
  ];
  const find = (lang: TemplateVersion["lang"], format: TemplateVersion["format"]) =>
    versions.find((v) => v.lang === lang && v.format === format) ?? versions[0];

  const [held, setHeld] = useState(false);
  const [ref, step, setStep] = useCycle(steps.length, 1900, 0, held);
  const [lang, format] = steps[step];
  const current = find(lang, format);

  function pick(nextLang: TemplateVersion["lang"], nextFormat: TemplateVersion["format"]) {
    setHeld(true);
    setStep(steps.findIndex(([l, f]) => l === nextLang && f === nextFormat));
  }

  return (
    <div ref={ref} className="sr-template">
      <div className="sr-template-stage">
        <div className={`sr-template-frame ${format === "4:5" ? "is-45" : "is-916"}`}>
          {versions.map((v) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={v.src}
              src={v.src}
              alt={v === current ? `Concept 4, onguent, version ${v.lang} ${v.format}` : ""}
              loading="lazy"
              decoding="async"
              width={640}
              height={v.format === "4:5" ? 800 : 1138}
              className={v === current ? "is-on" : ""}
            />
          ))}
          <div className="sr-zones" aria-hidden>
            <span className="sr-zone sr-zone-title" data-label="Titre" />
            <span className="sr-zone sr-zone-product" data-label="Produit" />
            <span className="sr-zone sr-zone-logo" data-label="Logo" />
            <span className="sr-zone sr-zone-cta" data-label="CTA" />
          </div>
          <span className="sr-chip sr-chip-corner" aria-live="polite">
            {lang}
          </span>
          <span className="sr-chip sr-chip-format" aria-hidden>
            {format}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 pt-5" role="group" aria-label="Choisir une version">
        {(["FR", "DE", "EN"] as const).map((l) => (
          <button
            key={l}
            type="button"
            className={`sr-toggle ${l === lang ? "is-on" : ""}`}
            aria-pressed={l === lang}
            onClick={() => pick(l, format)}
          >
            {l}
          </button>
        ))}
        <span className="mx-1 h-4 w-px bg-border" aria-hidden />
        {(["4:5", "9:16"] as const).map((f) => (
          <button
            key={f}
            type="button"
            className={`sr-toggle ${f === format ? "is-on" : ""}`}
            aria-pressed={f === format}
            onClick={() => pick(lang, f)}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Moodboard collage: tiles appear one after the other, then drift slightly
 * with the scroll (each tile at its own speed).
 */
export function Moodboard({
  items,
}: {
  items: Array<{ src: string; alt: string; style: CSSProperties; speed: number; width: number; height: number }>;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  const reduced = useReducedMotion();
  const tiles = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let visible = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // -1 when the board enters at the bottom, +1 when it leaves at the top.
      const p = (window.innerHeight / 2 - (r.top + r.height / 2)) / (window.innerHeight / 2 + r.height / 2);
      tiles.current.forEach((t, i) => {
        if (t) t.style.setProperty("--py", `${(p * items[i].speed).toFixed(1)}px`);
      });
    };
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, items, ref]);

  return (
    <div ref={ref} className={`sr-mood ${inView ? "is-in" : ""}`}>
      {items.map((it, i) => (
        <div
          key={it.src}
          ref={(node) => {
            tiles.current[i] = node;
          }}
          className="sr-mood-tile"
          style={{ ...it.style, "--d": `${i * 120}ms`, "--drift": `${i % 2 ? -1 : 1}` } as CSSProperties}
        >
          <div className="sr-mood-inner">
            <Image src={it.src} alt={it.alt} width={it.width} height={it.height} sizes="(min-width: 1024px) 22vw, 45vw" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * The root layout renders <html lang="en"> for the whole site. This page is
 * in French: switch the document language while it is open (the page wrapper
 * also carries lang="fr").
 */
export function PageLang({ lang }: { lang: string }) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);
  return null;
}

/** Contact pill, fixed bottom right, shown once the visitor has scrolled past the first screen. */
export function FloatingContact({ href }: { href: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 600;
      setOn(window.scrollY > window.innerHeight * 0.9 && !nearEnd);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <a href={href} className={`sr-float ${on ? "is-on" : ""}`} aria-hidden={!on} tabIndex={on ? 0 : -1}>
      Contact
    </a>
  );
}
