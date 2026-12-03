"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";

/**
 * Small client-side pieces that make /ads move: scroll reveals, videos that
 * play only while on screen, a sound toggle, count-up numbers, a thumbnail
 * marquee and a reading progress bar. No animation library: CSS transitions
 * driven by IntersectionObserver. Everything is static when the visitor asks
 * for reduced motion (see the .ads-* rules in globals.css).
 */

const SOUND_EVENT = "ads:sound";

function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15 }, once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}

/** Fades and lifts its children in when they enter the viewport. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "figure" | "header" | "li";
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref as Ref<never>}
      className={`ads-reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Big title whose words rise one after the other on load. */
export function KineticTitle({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h1 className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="ads-word" aria-hidden>
          <span style={{ "--d": `${120 + i * 110}ms` } as CSSProperties}>{word}</span>
        </span>
      ))}
    </h1>
  );
}

/** Counts up from 0 to `value` the first time it is seen. */
export function CountUp({ value, className = "" }: { value: number; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const duration = reduced ? 0 : 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = duration ? Math.min(1, (t - start) / duration) : 1;
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {n}
    </span>
  );
}

/** Thin bar at the very top showing how far down the page you are. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return <div ref={ref} className="ads-progress" aria-hidden />;
}

/** Two rows of thumbnails sliding in opposite directions. */
export function Marquee({ images }: { images: string[] }) {
  if (images.length === 0) return null;
  const half = Math.ceil(images.length / 2);
  const rows = [images.slice(0, half), images.slice(half)];
  return (
    <div className="ads-marquee" aria-hidden>
      {rows.map((row, r) => (
        <div key={r} className={`ads-marquee-row ${r === 1 ? "is-reverse" : ""}`}>
          {[...row, ...row].map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" loading={i < 12 ? "eager" : "lazy"} decoding="async" />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * A video that plays (muted, looped) only while it is on screen, with a sound
 * toggle. Turning the sound on for one video mutes all the others.
 */
export function AdVideo({
  src,
  label,
  className = "",
  wide = false,
  poster,
}: {
  src: string;
  label: string;
  className?: string;
  wide?: boolean;
  poster?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.45 }, false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) {
      v.play().catch(() => undefined);
    } else {
      v.pause();
      if (!v.muted) {
        v.muted = true;
        setMuted(true);
      }
    }
  }, [inView]);

  useEffect(() => {
    function onSound(e: Event) {
      const v = videoRef.current;
      if (v && (e as CustomEvent<HTMLVideoElement>).detail !== v && !v.muted) {
        v.muted = true;
        setMuted(true);
      }
    }
    window.addEventListener(SOUND_EVENT, onSound);
    return () => window.removeEventListener(SOUND_EVENT, onSound);
  }, []);

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: v }));
      v.play().catch(() => undefined);
    }
  }

  return (
    <div ref={ref} className={`ads-video group ${wide ? "aspect-video" : "aspect-[9/16]"} ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
        onClick={toggleSound}
        aria-label={label}
      />
      <button
        type="button"
        onClick={toggleSound}
        className="ads-sound"
        aria-pressed={!muted}
        aria-label={muted ? "Activer le son" : "Couper le son"}
      >
        <span className="ads-sound-bars" data-on={!muted} aria-hidden>
          <i />
          <i />
          <i />
        </span>
        {muted ? "Son" : "Son activé"}
      </button>
      <div className="ads-video-progress" aria-hidden>
        <div style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}
