import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { AdVideo, CountUp, KineticTitle, Reveal, ScrollProgress } from "../ads/ads-motion";
import { ConceptColumn, FloatingContact, Moodboard, PageLang, Stage, TemplateBoard, XfadeTile } from "./swissroc-motion";
import { CONCEPTS, KEY_VISUALS, RANGE_LIFE, REVIEW_ONGUENT, TEMPLATE, VIDEOS, adRange } from "./media";
import "./swissroc.css";

/**
 * Hidden application page for the Creative Lead role at Swissroc Group:
 * malowmorvan.com/swissroc. Not linked from the site, not indexed
 * (metadata below + X-Robots-Tag in next.config.ts).
 *
 * Same look as /ads (dark, numbered sections, R2 media). Content rule: only
 * the facts Malow listed. The boards (moodboard, concepts, ad template) are
 * rebuilt from the final deliverables, and the page says so.
 */

export const metadata: Metadata = {
  title: `Du brief à la livraison · ${siteConfig.name}`,
  metadataBase: new URL("https://malowmorvan.com"),
  description: "Candidature Creative Lead, Swissroc Group. SOS Repair, du brief à la livraison : organisation, workflow IA, planning, 86 ads.",
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Du brief à la livraison · Malow Morvan",
    description: "Candidature Creative Lead, Swissroc Group. SOS Repair, mené du brief à la livraison.",
    locale: "fr_CH",
    type: "website",
    images: [{ url: "/swissroc/og.jpg", width: 1200, height: 630, alt: "Du brief à la livraison. SOS Repair, Poderm." }],
  },
  twitter: { card: "summary_large_image", images: ["/swissroc/og.jpg"] },
};

const pad = (n: number) => String(n).padStart(2, "0");
const TOTAL = 7;

const STATS = [
  { value: null, text: "≈ 6", label: "semaines du brief au lancement" },
  { value: 5, label: "concepts de lancement" },
  { value: 86, label: "ads sur la vie de la gamme" },
  { value: 3, label: "langues, FR · DE · EN" },
  { value: 9, label: "supports" },
];

const NAV = [
  "Votre annonce",
  "Organisation",
  "Workflow IA",
  "Planning",
  "SOS Repair",
  "Chez Swissroc",
  "Autres projets",
];

const MATCH = [
  {
    verb: "Cadrer",
    ad: "Cadrer les projets et écrire les briefs.",
    me: "De la commande du marketing à la DA, aux concepts et aux livrables.",
  },
  {
    verb: "Piloter",
    ad: "Tenir les plannings et les validations.",
    me: "Planning tenu par le Creative Lead. Validations avec le marketing.",
  },
  {
    verb: "Diriger",
    ad: "Gérer les projets et la direction artistique.",
    me: "Direction de 2 graphistes, qui mettent en page à partir des images créées.",
  },
  {
    verb: "Industrialiser",
    ad: "Créer des templates et des process. Introduire une production assistée par IA.",
    me: "Mise en place du workflow IA de l'équipe design, et de scripts de traduction et d'export.",
  },
  {
    verb: "Garantir",
    ad: "Garder la cohérence de l'identité du groupe et de ses filiales.",
    me: "Une chaîne de création unique pour 9 supports et toutes les gammes.",
  },
];

const SUPPORTS = [
  "3D du produit",
  "Key visuals",
  "Ads Meta",
  "Site web",
  "Newsletters",
  "Réseaux sociaux",
  "Formation interne",
  "Pharmacies",
  "Salons",
];

const PHASES = ["Brief", "Cadrage", "Direction artistique", "Production", "Déclinaisons", "Lancement"];


const MOOD = [
  { ...KEY_VISUALS.onguent, alt: "Key visual SOS Repair, onguent", speed: -40, style: { left: "0%", top: "6%", width: "31%" } },
  { ...KEY_VISUALS.onguentTexture, alt: "Texture de l'onguent", speed: 30, style: { left: "27%", top: "40%", width: "22%" } },
  { src: adRange(28, 28)[0].src, width: 270, height: 480, alt: "Concept « Talons »", speed: -20, style: { left: "35%", top: "0%", width: "15%" } },
  { ...KEY_VISUALS.rollon, alt: "Key visual SOS Repair, roll-on", speed: 50, style: { left: "52%", top: "10%", width: "28%" } },
  { ...KEY_VISUALS.rollonTexture, alt: "Texture du sérum roll-on", speed: -30, style: { left: "78%", top: "0%", width: "22%" } },
  { src: adRange(83, 83)[0].src, width: 270, height: 480, alt: "Campagne d'hiver", speed: 25, style: { left: "82%", top: "46%", width: "16%" } },
  { src: adRange(42, 42)[0].src, width: 270, height: 480, alt: "Concept « Roll-on »", speed: -15, style: { left: "8%", top: "54%", width: "13%" } },
];

/* ------------------------------------------------------------------ */

function SectionHead({
  n,
  kicker,
  title,
  children,
}: {
  n: number;
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Reveal className="flex max-w-3xl flex-col gap-5">
      <div className="flex items-baseline gap-3">
        <span className="ads-number">{pad(n)}</span>
        <span className="label-caps text-muted">
          / {pad(TOTAL)} · {kicker}
        </span>
      </div>
      <h2 className="text-balance text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
      {children && <div className="max-w-xl text-sm leading-relaxed text-foreground/80">{children}</div>}
    </Reveal>
  );
}

function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section
      id={id}
      className={`flex scroll-mt-16 flex-col gap-12 border-t border-border px-5 pt-14 pb-24 sm:px-8 ${className}`}
    >
      {children}
    </section>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="sr-note label-caps text-muted">{children}</p>;
}

/* ---------- Org chart (SVG, arrows draw on appearance) ---------- */

function OrgNode({
  x,
  y,
  w,
  h,
  title,
  lines,
  strong = false,
  dashed = false,
  d = 0,
  size = 1,
  badge,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines: string[];
  strong?: boolean;
  dashed?: boolean;
  d?: number;
  size?: number;
  badge?: string;
}) {
  const cx = x + w / 2;
  const t = 16 * size;
  const s = 12.5 * size;
  const top = y + h / 2 - ((lines.length * s * 1.45) + t) / 2 + t * 0.85;
  return (
    <g className="sr-org-node" style={{ "--d": `${d}ms` } as CSSProperties}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        className={strong ? "sr-org-box is-strong" : dashed ? "sr-org-box is-dashed" : "sr-org-box"}
      />
      <text x={cx} y={top} textAnchor="middle" className={strong ? "sr-org-title is-strong" : "sr-org-title"} fontSize={t}>
        {title}
      </text>
      {badge && (
        <text x={x + w - 7} y={y + 14} textAnchor="end" className="sr-org-badge" fontSize={10}>
          {badge}
        </text>
      )}
      {lines.map((line, i) => (
        <text
          key={line}
          x={cx}
          y={top + t * 0.6 + (i + 1) * s * 1.45}
          textAnchor="middle"
          className={strong ? "sr-org-sub is-strong" : "sr-org-sub"}
          fontSize={s}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function OrgEdge({
  d,
  delay,
  label,
  lx,
  ly,
  anchor = "middle",
  dashed = false,
  size = 1,
}: {
  d: string;
  delay: number;
  label?: string;
  lx?: number;
  ly?: number;
  anchor?: "start" | "middle" | "end";
  dashed?: boolean;
  size?: number;
}) {
  const style = { "--d": `${delay}ms` } as CSSProperties;
  return (
    <g>
      <path d={d} pathLength={1} className={`sr-org-line ${dashed ? "is-dashed" : ""}`} style={style} />
      <path d={d} className="sr-org-head" markerEnd="url(#sr-arrow)" style={style} />
      {label && (
        <text x={lx} y={ly} textAnchor={anchor} className="sr-org-label" fontSize={11.5 * size} style={style}>
          {label}
        </text>
      )}
    </g>
  );
}

function ArrowDefs() {
  return (
    <defs>
      <marker id="sr-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" className="sr-org-arrow" />
      </marker>
    </defs>
  );
}

function OrgChart() {
  const me = ["DA · planning", "3D · images · vidéos · ads"];
  return (
    <Stage className="sr-org">
      {/* Desktop: left to right */}
      <svg viewBox="0 0 1000 430" className="sr-org-wide" role="img" aria-label="Organisation du projet SOS Repair">
        <ArrowDefs />
        <OrgNode x={40} y={50} w={250} h={120} title="Marketing" lines={["Commande le projet", "Valide avec le Creative Lead"]} d={0} />
        <OrgNode x={375} y={30} w={250} h={160} title="Creative Lead" lines={me} strong d={150} />
        <OrgNode x={710} y={50} w={250} h={120} title="2 graphistes" lines={["Mises en page", "à partir des images"]} d={300} />
        <OrgNode x={375} y={300} w={250} h={100} title="Assets livrés" lines={["Images, vidéos, ads, mises en page"]} d={450} />
        <OrgNode x={40} y={300} w={250} h={100} title="Prestataires" lines={["Stand de salon · impressions"]} dashed d={600} />

        <OrgEdge d="M292,90 L372,90" delay={700} label="brief" lx={332} ly={80} />
        <OrgEdge d="M373,130 L294,130" delay={850} label="validations" lx={334} ly={152} />
        <OrgEdge d="M627,110 L707,110" delay={1000} label="images" lx={667} ly={100} />
        <OrgEdge d="M500,192 L500,297" delay={1150} label="livraison" lx={512} ly={250} anchor="start" />
        <OrgEdge d="M373,350 C305,350 232,270 232,174" delay={1350} label="au marketing" lx={318} ly={378} anchor="middle" />
        <OrgEdge d="M110,172 L110,297" delay={1550} label="pilote" lx={98} ly={240} anchor="end" dashed />
      </svg>

      {/* Phones: top to bottom */}
      <svg viewBox="0 0 360 790" className="sr-org-tall" role="img" aria-label="Organisation du projet SOS Repair">
        <ArrowDefs />
        <OrgNode x={30} y={20} w={300} h={90} title="Marketing" lines={["Commande le projet · valide"]} d={0} size={1.05} />
        <OrgNode x={30} y={200} w={300} h={120} title="Creative Lead" lines={me} strong d={150} size={1.05} />
        <OrgNode x={20} y={410} w={155} h={100} title="2 graphistes" lines={["Mises en page", "à partir", "des images"]} d={300} />
        <OrgNode x={185} y={410} w={155} h={100} title="Assets livrés" lines={["Images, vidéos,", "ads, mises en page"]} d={450} />
        <OrgNode x={185} y={570} w={155} h={56} title="Marketing" lines={[]} d={600} />
        <OrgNode x={185} y={680} w={155} h={90} title="Prestataires" lines={["Stand de salon", "impressions"]} dashed d={750} />

        <OrgEdge d="M130,112 L130,197" delay={700} label="brief" lx={118} ly={160} anchor="end" size={1.1} />
        <OrgEdge d="M230,198 L230,114" delay={850} label="validations" lx={242} ly={160} anchor="start" size={1.1} />
        <OrgEdge d="M97,322 L97,407" delay={1000} label="images" lx={85} ly={370} anchor="end" size={1.1} />
        <OrgEdge d="M262,322 L262,407" delay={1150} label="livraison" lx={274} ly={370} anchor="start" size={1.1} />
        <OrgEdge d="M262,512 L262,567" delay={1350} />
        <OrgEdge d="M262,628 L262,677" delay={1550} label="pilote" lx={250} ly={658} anchor="end" dashed size={1.1} />
      </svg>
    </Stage>
  );
}

/* ---------- Planning ---------- */

function Planning() {
  return (
    <Stage className="sr-plan" threshold={0.35}>
      <div className="sr-plan-axis">
        <div className="sr-plan-main">
          <span className="sr-plan-end is-start label-caps">Brief</span>
          <span className="sr-plan-end is-launch label-caps">Lancement</span>
          <div className="sr-plan-bar" />
          <span className="sr-plan-weeks">≈ 6 semaines</span>
        </div>
        <div className="sr-plan-tail">
          <div className="sr-plan-dash" />
          <span className="sr-plan-tail-label label-caps">Vie de la gamme →</span>
        </div>
      </div>

      <ol className="sr-phases">
        {PHASES.map((p, i) => (
          <li key={p} className="sr-phase" style={{ "--d": `${1300 + i * 160}ms` } as CSSProperties}>
            <span className="label-caps text-muted">{pad(i + 1)}</span>
            <span>{p}</span>
          </li>
        ))}
        <li className="sr-phase is-after" style={{ "--d": `${1300 + PHASES.length * 160}ms` } as CSSProperties}>
          <span className="label-caps text-muted">puis</span>
          <span>Vie de la gamme</span>
        </li>
      </ol>

      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="text-sm">
          <span className="sr-dot" aria-hidden /> Planning tenu par le Creative Lead.
        </p>
        <Note>Phases dans l&apos;ordre, sans durée par phase.</Note>
      </div>
    </Stage>
  );
}

/* ---------- Workflow IA ---------- */

const WF_LANES = [
  { title: "Création", sub: "Creative Lead" },
  { title: "Mise en page", sub: "2 graphistes" },
  { title: "Déclinaison", sub: "Scripts" },
];

const WF_STEPS: Array<{ lane: number; title: string; lines: string[]; ai?: boolean; out?: boolean }> = [
  { lane: 0, title: "Brief", lines: ["Marketing"] },
  { lane: 0, title: "3D produit", lines: ["Cinema 4D", "Octane"] },
  { lane: 0, title: "Images", lines: ["Nano Banana Pro"], ai: true },
  { lane: 0, title: "Vidéo", lines: ["Kling", "Seedance"], ai: true },
  { lane: 0, title: "Montage", lines: ["After Effects"] },
  { lane: 1, title: "Mise en page", lines: ["InDesign"] },
  { lane: 2, title: "Export", lines: ["traduction", "automatique"], ai: false },
  { lane: 2, title: "Sortie", lines: ["FR · DE · EN", "4:5 · 9:16", "9 supports"], out: true },
];

function WorkflowChart() {
  // Desktop geometry: lanes stacked, steps step down as the work changes hands.
  const W = 96;
  const X = [130, 248, 366, 484, 602, 720, 838, 956];
  const Y = [40, 150, 260];
  const H = 80;
  return (
    <Stage className="sr-org sr-wf">
      <svg viewBox="0 0 1100 360" className="sr-org-wide" role="img" aria-label="Workflow de production SOS Repair, du brief aux 9 supports">
        <ArrowDefs />
        {WF_LANES.map((l, i) => (
          <g key={l.title} className="sr-org-node" style={{ "--d": `${i * 120}ms` } as CSSProperties}>
            {i > 0 && <line x1={0} x2={1100} y1={Y[i] - 15} y2={Y[i] - 15} className="sr-wf-sep" />}
            <text x={0} y={Y[i] + 36} className="sr-org-title" fontSize={14}>{l.title}</text>
            <text x={0} y={Y[i] + 54} className="sr-org-sub" fontSize={11}>{l.sub}</text>
          </g>
        ))}
        {WF_STEPS.map((s, i) => (
          <OrgNode
            key={s.title}
            x={X[i]}
            y={Y[s.lane]}
            w={s.out ? 140 : W}
            h={H}
            title={s.title}
            lines={s.lines}
            strong={s.out}
            badge={s.ai ? "IA" : undefined}
            size={0.85}
            d={300 + i * 130}
          />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <OrgEdge key={i} d={`M${X[i] + W + 2},80 L${X[i + 1] - 2},80`} delay={500 + i * 130} />
        ))}
        <OrgEdge d={`M650,122 L650,190 L${X[5] - 2},190`} delay={1100} />
        <OrgEdge d={`M768,232 L768,300 L${X[6] - 2},300`} delay={1250} />
        <OrgEdge d={`M${X[6] + W + 2},300 L${X[7] - 2},300`} delay={1400} />
      </svg>

      <svg viewBox="0 0 360 790" className="sr-org-tall" role="img" aria-label="Workflow de production SOS Repair, du brief aux 9 supports">
        <ArrowDefs />
        {[
          { lane: 0, from: 0, to: 4 },
          { lane: 1, from: 5, to: 5 },
          { lane: 2, from: 6, to: 7 },
        ].map(({ lane, from, to }) => {
          const top = 20 + from * 92;
          const bottom = 20 + to * 92 + (to === 7 ? 96 : 70);
          const mid = (top + bottom) / 2;
          return (
            <g key={lane} className="sr-org-node" style={{ "--d": `${lane * 120}ms` } as CSSProperties}>
              <line x1={98} x2={98} y1={top} y2={bottom} className="sr-wf-bracket" />
              <text x={88} y={mid - 2} textAnchor="end" className="sr-org-title" fontSize={13}>{WF_LANES[lane].title}</text>
              <text x={88} y={mid + 14} textAnchor="end" className="sr-org-sub" fontSize={11}>{WF_LANES[lane].sub}</text>
            </g>
          );
        })}
        {WF_STEPS.map((s, i) => (
          <OrgNode
            key={s.title}
            x={115}
            y={20 + i * 92}
            w={235}
            h={s.out ? 96 : 70}
            title={s.title}
            lines={s.out ? s.lines : [s.lines.join(", ")]}
            strong={s.out}
            badge={s.ai ? "IA" : undefined}
            size={0.95}
            d={300 + i * 120}
          />
        ))}
        {WF_STEPS.slice(0, -1).map((_, i) => (
          <OrgEdge key={i} d={`M232,${20 + i * 92 + 72} L232,${20 + (i + 1) * 92 - 2}`} delay={450 + i * 120} />
        ))}
      </svg>
      <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-sm">
        <p>
          <span className="sr-ia-key">IA</span> Étape générée par IA
        </p>
        <p className="text-muted">Automatisation en Python et avec Claude.</p>
      </div>
    </Stage>
  );
}

/** 1 création → 3 langues → 6 versions, with the six real delivered frames. */
function MultiplyBoard() {
  return (
    <Stage className="sr-tree" threshold={0.3}>
      <div className="flex justify-center">
        <span className="sr-tree-root">1 création</span>
      </div>
      <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="sr-tree-links" aria-hidden>
        {[100, 300, 500].map((x, i) => (
          <path key={x} d={`M300,0 C300,30 ${x},30 ${x},60`} pathLength={1} className="sr-org-line" style={{ "--d": `${300 + i * 80}ms` } as CSSProperties} />
        ))}
      </svg>
      <div className="grid grid-cols-3">
        {["FR", "DE", "EN"].map((l, i) => (
          <span key={l} className="sr-tree-lang sr-org-node" style={{ "--d": `${600 + i * 80}ms` } as CSSProperties}>
            {l}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="sr-tree-links" aria-hidden>
        {[0, 1, 2].flatMap((g) =>
          [0, 1].map((k) => {
            const from = 100 + g * 200;
            const to = 50 + (g * 2 + k) * 100;
            return (
              <path key={`${g}${k}`} d={`M${from},0 C${from},30 ${to},30 ${to},60`} pathLength={1} className="sr-org-line" style={{ "--d": `${850 + (g * 2 + k) * 70}ms` } as CSSProperties} />
            );
          })
        )}
      </svg>
      <div className="grid grid-cols-6 items-end gap-1.5 sm:gap-2">
        {TEMPLATE.map((v, i) => (
          <figure key={v.src} className="sr-tree-leaf sr-org-node flex flex-col gap-1.5" style={{ "--d": `${1100 + i * 90}ms` } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.src} alt={`Concept 4, onguent, ${v.lang} ${v.format}`} loading="lazy" width={640} height={v.format === "4:5" ? 800 : 1138} className={v.format === "4:5" ? "aspect-[4/5]" : "aspect-[9/16]"} />
            <figcaption className="label-caps text-center text-muted">{v.format}</figcaption>
          </figure>
        ))}
      </div>
      <div className="flex flex-col gap-1 border-t border-border pt-4">
        <p className="text-sm">
          <span className="ads-stat mr-2">× 2</span>produits ={" "}
          <span className="ads-stat mx-1">12</span> ads pour le concept 4
        </p>
        <p className="text-xs text-muted">Les 6 versions livrées du concept 4, onguent.</p>
      </div>
    </Stage>
  );
}

const VOLUME = [
  { group: "Lancement", total: 54, rows: CONCEPTS.map((c) => ({ name: c.name, count: c.ads.length })) },
  { group: "Vie de la gamme", total: 32, rows: RANGE_LIFE.map((r) => ({ name: r.name, count: r.count })) },
];

/** Horizontal bars: ads per concept and per campaign (single series, one ink). */
function VolumeChart() {
  const max = 12;
  let k = 0;
  return (
    <Stage className="sr-vol" threshold={0.3}>
      <div className="flex items-end justify-between gap-4">
        <span className="label-caps text-muted">Ads produites par concept et par campagne</span>
        <span className="ads-stat">86</span>
      </div>
      {VOLUME.map((g) => (
        <div key={g.group} className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between border-b border-border pb-1.5">
            <span className="label-caps">{g.group}</span>
            <span className="label-caps text-muted">{g.total} ads</span>
          </div>
          {g.rows.map((r) => {
            const d = k++ * 70;
            return (
              <div key={r.name} className="sr-vol-row" title={`${r.name} : ${r.count} ads`}>
                <span className="sr-vol-name">{r.name}</span>
                <span className="sr-vol-track">
                  <span className="sr-vol-bar" style={{ width: `${(r.count / max) * 100}%`, "--d": `${d}ms` } as CSSProperties} />
                </span>
                <span className="sr-vol-val">{r.count}</span>
              </div>
            );
          })}
        </div>
      ))}
      <div className="sr-vol-axis label-caps text-muted" aria-hidden>
        <span>0</span>
        <span>6</span>
        <span>12</span>
      </div>
    </Stage>
  );
}

/* ---------- Case study ---------- */

function CaseStep({
  n,
  title,
  children,
  media,
}: {
  n: number;
  title: string;
  children: ReactNode;
  media: ReactNode;
}) {
  return (
    <div className="sr-step grid gap-8 border-t border-border pt-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-14">
      <Reveal as="header" className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
        <span className="label-caps text-muted">Étape {n} / 7</span>
        <h3 className="text-2xl font-medium leading-tight tracking-tight sm:text-3xl">{title}</h3>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-foreground/80">{children}</div>
      </Reveal>
      <div className="min-w-0">{media}</div>
    </div>
  );
}

function KV({ img, alt, className = "" }: { img: { src: string; width: number; height: number }; alt: string; className?: string }) {
  return (
    <div className={`ads-video ${className}`}>
      <Image src={img.src} alt={alt} width={img.width} height={img.height} sizes="(min-width: 1024px) 30vw, 50vw" />
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span key={t} className="sr-chip">
          {t}
        </span>
      ))}
    </div>
  );
}

function CaseStudy() {
  return (
    <div className="flex flex-col gap-16">
      {/* 1 */}
      <CaseStep
        n={1}
        title="Le brief"
        media={
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <Reveal className="sr-card flex flex-col gap-5">
              <span className="label-caps text-muted">La commande, en résumé</span>
              <dl className="sr-brief">
                <dt>De</dt>
                <dd>Marketing Poderm</dd>
                <dt>Gamme</dt>
                <dd>SOS Repair, nouvelle gamme</dd>
                <dt>Pour</dt>
                <dd>Les pieds secs et abîmés</dd>
                <dt>Produits</dt>
                <dd>Un onguent et un sérum roll-on</dd>
              </dl>
            </Reveal>
            <div className="grid grid-cols-2 gap-3">
              <Reveal delay={120}>
                <KV img={KEY_VISUALS.onguentTexture} alt="Texture de l'onguent SOS Repair" className="aspect-[3/4]" />
              </Reveal>
              <Reveal delay={220}>
                <KV img={KEY_VISUALS.rollonTexture} alt="Texture du sérum roll-on SOS Repair" className="aspect-[3/4]" />
              </Reveal>
            </div>
          </div>
        }
      >
        <p>Le marketing commande une nouvelle gamme pour les pieds secs et abîmés. Deux produits : un onguent et un sérum roll-on.</p>
      </CaseStep>

      {/* 2 */}
      <CaseStep
        n={2}
        title="Cadrage et planning"
        media={
          <div className="flex flex-col gap-8">
            <ol className="ads-chain grid grid-cols-3 sm:grid-cols-9">
              {SUPPORTS.map((s, i) => (
                <Reveal as="li" key={s} delay={i * 70} className="ads-chain-step">
                  <span className="label-caps text-muted">{pad(i + 1)}</span>
                  <span className="text-[0.82rem] font-medium leading-tight">{s}</span>
                </Reveal>
              ))}
            </ol>
            <Reveal className="flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["2", "produits"],
                ["3", "langues"],
                ["2", "formats, 4:5 et 9:16"],
                ["9", "supports"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col">
                  <span className="ads-stat">{v}</span>
                  <span className="label-caps text-muted">{l}</span>
                </div>
              ))}
            </Reveal>
          </div>
        }
      >
        <p>Découpage de la commande en livrables : supports, produits, langues, formats.</p>
        <p>Planning posé et tenu jusqu&apos;au lancement. Validations avec le marketing.</p>
      </CaseStep>

      {/* 3 */}
      <CaseStep
        n={3}
        title="Direction artistique"
        media={
          <div className="flex flex-col gap-14">
            <div className="flex flex-col gap-3">
              <span className="label-caps text-muted">Moodboard</span>
              <Moodboard items={MOOD} />
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="label-caps text-muted">Les 5 concepts de lancement</span>
                <span className="label-caps text-muted">Chaque visuel passe d&apos;une langue et d&apos;un format à l&apos;autre</span>
              </div>
              <Stage className="sr-concepts" threshold={0.2}>
                {CONCEPTS.map((c, i) => (
                  <ConceptColumn key={c.name} name={c.name} ads={c.ads} index={i} />
                ))}
              </Stage>
              <Reveal className="flex flex-col gap-2 border-t border-border pt-4 text-sm sm:flex-row sm:items-baseline sm:justify-between">
                <p>
                  <span className="ads-stat mr-2 align-baseline">54</span> ads au lancement.
                </p>
                <p className="text-muted">Les 32 autres couvrent la vie de la gamme (étape 7).</p>
              </Reveal>
            </div>
            <Note>Planches reconstituées à partir des livrables.</Note>
          </div>
        }
      >
        <p>Direction artistique de la gamme, puis cinq concepts de lancement.</p>
        <p>Chaque concept est ensuite décliné en langues et en formats.</p>
      </CaseStep>

      {/* 4 */}
      <CaseStep
        n={4}
        title="Production"
        media={
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Reveal>
                <KV img={KEY_VISUALS.onguent} alt="Key visual SOS Repair, onguent" className="aspect-[4/5]" />
              </Reveal>
              <Reveal delay={120}>
                <KV img={KEY_VISUALS.rollon} alt="Key visual SOS Repair, roll-on" className="aspect-[4/5]" />
              </Reveal>
              <Reveal delay={240} className="col-span-2 mx-auto w-1/2 sm:col-span-1 sm:w-auto">
                <AdVideo src={VIDEOS.winter.src} poster={VIDEOS.winter.poster} label="SOS Repair, campagne d'hiver, onguent" />
              </Reveal>
            </div>
            <Reveal className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <span className="label-caps text-muted">Création</span>
                <Chips items={["3D · Cinema 4D, Octane", "Images · Nano Banana Pro", "Vidéo · Kling, Seedance", "Montage · After Effects"]} />
              </div>
              <div className="flex flex-col gap-2">
                <span className="label-caps text-muted">Les 2 graphistes</span>
                <Chips items={["Mise en page · InDesign"]} />
              </div>
            </Reveal>
          </div>
        }
      >
        <p>Modélisation du produit en 3D. Création des images, des vidéos et des ads.</p>
        <p>Mises en page par les 2 graphistes, à partir de ces images.</p>
      </CaseStep>

      {/* 5 */}
      <CaseStep
        n={5}
        title="Déclinaisons"
        media={
          <div className="flex flex-col gap-14">
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <TemplateBoard versions={TEMPLATE} />
              <Reveal className="flex flex-col gap-4 text-sm leading-relaxed text-foreground/80">
                <span className="label-caps text-muted">Principe du gabarit</span>
                <p>Un même visuel. Le cadre passe de 4:5 à 9:16, la langue de FR à DE puis EN.</p>
                <p>L&apos;image affichée est chaque fois la vraie version livrée. Les zones titre, produit, logo et CTA sont un schéma du principe, pas un fichier d&apos;origine.</p>
              </Reveal>
            </div>
            <div className="flex flex-col gap-4">
              <span className="label-caps text-muted">Concept 4, la même vidéo en 3 langues</span>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {(
                  [
                    ["FR", VIDEOS.concept4Fr],
                    ["DE", VIDEOS.concept4De],
                    ["EN", VIDEOS.concept4En],
                  ] as const
                ).map(([l, v], i) => (
                  <Reveal key={l} delay={i * 120} className="flex flex-col gap-2">
                    <AdVideo src={v.src} poster={v.poster} label={`SOS Repair, concept 4, version ${l}`} />
                    <span className="label-caps">{l}</span>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        }
      >
        <p>Une création devient toutes ses versions : 3 langues, 2 formats.</p>
        <p>Des scripts de traduction et d&apos;export adaptent automatiquement une création en FR, DE et EN.</p>
      </CaseStep>

      {/* 6 */}
      <CaseStep
        n={6}
        title="Livraison"
        media={
          <Stage className="sr-handoff" threshold={0.4}>
            <div className="sr-handoff-box is-strong" style={{ "--d": "0ms" } as CSSProperties}>
              <span className="label-caps">Assets livrés</span>
              <span className="text-xs">Images, vidéos, ads, mises en page</span>
            </div>
            <span className="sr-handoff-arrow" style={{ "--d": "250ms" } as CSSProperties} aria-hidden>→</span>
            <div className="sr-handoff-box" style={{ "--d": "400ms" } as CSSProperties}>
              <span className="label-caps">Marketing</span>
              <span className="text-xs text-muted">Reçoit les assets</span>
            </div>
            <span className="sr-handoff-arrow" style={{ "--d": "650ms" } as CSSProperties} aria-hidden>→</span>
            <div className="sr-handoff-box is-dashed" style={{ "--d": "800ms" } as CSSProperties}>
              <span className="label-caps">Prestataires</span>
              <span className="text-xs text-muted">Stand de salon, impressions. Pilotés par le marketing.</span>
            </div>
          </Stage>
        }
      >
        <p>Livraison des assets au marketing.</p>
        <p>Le marketing pilote les prestataires du stand de salon et des impressions.</p>
      </CaseStep>

      {/* 7 */}
      <CaseStep
        n={7}
        title="Vie de la gamme"
        media={
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {RANGE_LIFE.map((r, i) => (
                <Reveal key={r.name} delay={i * 90} className="flex flex-col gap-2">
                  <XfadeTile ads={r.ads} offset={i * 300} label={r.name} />
                  <span className="text-[0.7rem] leading-snug sm:text-xs">{r.name}</span>
                  <span className="label-caps text-muted">{r.count} ads</span>
                </Reveal>
              ))}
            </div>
            <Reveal className="text-sm">
              <span className="ads-stat mr-2">32</span>ads après le lancement, avec la même chaîne.
            </Reveal>
            <div className="grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
              <Reveal>
                <AdVideo src={VIDEOS.podiatrist.src} poster={VIDEOS.podiatrist.poster} label="SOS Repair, podologue" />
              </Reveal>
              <Reveal delay={120}>
                <div className="ads-video aspect-[9/16]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={REVIEW_ONGUENT} alt="SOS Repair, avis client, onguent" loading="lazy" width={1080} height={1920} />
                </div>
              </Reveal>
            </div>
          </div>
        }
      >
        <p>Après le lancement, la gamme continue : promotions, Black Friday, avis clients, campagne d&apos;hiver, podologue.</p>
      </CaseStep>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function SwissrocPage() {
  const { contact } = siteConfig;
  return (
    <div lang="fr" className="ads-page sr-page">
      <ScrollProgress />
      <PageLang lang="fr" />
      <FloatingContact href={`mailto:${siteConfig.contact.email}`} />

      {/* ---------- Hero ---------- */}
      <section className="sr-hero grid min-h-[calc(100svh-4rem)] gap-8 px-5 pt-10 pb-10 sm:px-8 sm:pt-16 lg:gap-x-14 lg:gap-y-8">
        <div className="flex min-w-0 flex-col gap-6 sm:gap-8 [grid-area:a]">
          <p className="ads-fade label-caps text-muted">Candidature Creative Lead · Swissroc Group</p>
          <KineticTitle text="Du brief à la livraison." className="sr-title" />
        </div>
        <div className="flex min-w-0 flex-col gap-8 [grid-area:b]">
          <p
            className="ads-fade max-w-xl text-base leading-relaxed text-foreground/80"
            style={{ "--d": "450ms" } as CSSProperties}
          >
            Malow Morvan, Creative Lead chez Poderm, marque suisse de soins des pieds. 8 ans de design, Bachelor en
            communication visuelle à la HEAD Genève. Ici, un projet mené de bout en bout : SOS Repair, le meilleur
            lancement de l&apos;histoire de Poderm.
          </p>
          <dl
            className="ads-fade grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-10"
            style={{ "--d": "600ms" } as CSSProperties}
          >
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="label-caps order-2 max-w-[11rem] text-muted">{s.label}</dt>
                <dd className="ads-stat">{s.value === null ? s.text : <CountUp value={s.value} />}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="Sections" className="ads-fade flex flex-wrap gap-x-5 gap-y-2" style={{ "--d": "800ms" } as CSSProperties}>
            {NAV.map((t, i) => (
              <a key={t} href={`#s${i + 1}`} className="ads-navlink label-caps">
                <span className="text-muted">{pad(i + 1)}</span> {t}
              </a>
            ))}
          </nav>
          <div className="ads-fade flex flex-wrap gap-3" style={{ "--d": "900ms" } as CSSProperties}>
            <a href={`mailto:${siteConfig.contact.email}`} className="sr-button">
              Prendre contact <span className="sr-arrow" aria-hidden>→</span>
            </a>
          </div>
        </div>
        <div className="ads-fade grid grid-cols-2 gap-3 [grid-area:v] lg:w-[min(36vw,34rem)] lg:self-end" style={{ "--d": "300ms" } as CSSProperties}>
          <figure className="flex flex-col gap-2">
            <AdVideo src={VIDEOS.launchOnguent.src} poster={VIDEOS.launchOnguent.poster} label="Film de lancement SOS Repair, onguent" />
            <figcaption className="label-caps text-muted">Lancement · onguent</figcaption>
          </figure>
          <figure className="flex flex-col gap-2 lg:translate-y-10">
            <AdVideo src={VIDEOS.launchRollon.src} poster={VIDEOS.launchRollon.poster} label="Film de lancement SOS Repair, roll-on" />
            <figcaption className="label-caps text-muted">Lancement · roll-on</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- 01 Votre annonce ---------- */}
      <Section id="s1">
        <SectionHead n={1} kicker="Votre annonce, déjà en pratique" title="Ce que vous cherchez, déjà en pratique chez Poderm." />
        <div className="sr-match">
          <div className="sr-match-head label-caps text-muted">
            <span />
            <span>Votre annonce</span>
            <span>Déjà en pratique</span>
          </div>
          {MATCH.map((m, i) => (
            <Reveal key={m.verb} delay={i * 80} className="sr-match-row">
              <span className="sr-match-verb">{m.verb}</span>
              <span className="sr-match-ad">{m.ad}</span>
              <span className="sr-match-me">{m.me}</span>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- 02 Organisation ---------- */}
      <Section id="s2">
        <SectionHead n={2} kicker="Organisation du projet" title="Qui fait quoi, qui valide.">
          <p>Le marketing commande et valide. Le Creative Lead dirige la création. Les prestataires restent pilotés par le marketing.</p>
        </SectionHead>
        <OrgChart />
      </Section>

      {/* ---------- 03 Workflow IA ---------- */}
      <Section id="s3">
        <SectionHead n={3} kicker="Workflow IA" title="Une production assistée par IA, du brief aux 9 supports.">
          <p>Le workflow mis en place pour l&apos;équipe design. Chaque étape a ses outils et son responsable. La déclinaison en langues et en formats est automatisée.</p>
        </SectionHead>
        <WorkflowChart />
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <span className="label-caps text-muted">Une création, six versions</span>
            <MultiplyBoard />
          </div>
          <div className="flex flex-col gap-4">
            <span className="label-caps text-muted">Le volume produit</span>
            <VolumeChart />
          </div>
        </div>
      </Section>

      {/* ---------- 04 Planning ---------- */}
      <Section id="s4">
        <SectionHead n={4} kicker="Planning" title="Environ 6 semaines, du brief au lancement." />
        <Planning />
      </Section>

      {/* ---------- 05 Case study ---------- */}
      <Section id="s5">
        <SectionHead n={5} kicker="Étude de cas" title="SOS Repair, en 7 étapes.">
          <p>La nouvelle gamme Poderm pour les pieds secs et abîmés. Le meilleur lancement de l&apos;histoire de la marque.</p>
        </SectionHead>
        <CaseStudy />
      </Section>

      {/* ---------- 06 Swissroc ---------- */}
      <Section id="s6">
        <SectionHead
          n={6}
          kicker="Chez Swissroc"
          title={
            <>
              Chez Swissroc, trois chantiers proposés. <span className="sr-badge">Proposition</span>
            </>
          }
        >
          <p>Ce qui suit est une proposition, pas un bilan. Elle reprend ce qui marche chez Poderm, à l&apos;échelle d&apos;un groupe présent à Genève, Lausanne et Varsovie.</p>
        </SectionHead>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["État des lieux", "Recenser les supports du groupe et de ses filiales. Voir ce qui est cohérent et ce qui diverge."],
            ["Un brief et des templates communs", "Un même modèle de brief pour cadrer chaque demande. Des templates partagés pour les formats qui reviennent."],
            ["Un workflow de production IA documenté", "Chaque étape écrite, avec ses outils. L'équipe peut le reprendre en autonomie."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 110} className="sr-card sr-card-dashed flex flex-col gap-4">
              <span className="ads-number !text-[3rem]">{pad(i + 1)}</span>
              <h3 className="text-xl font-medium leading-tight tracking-tight">{t}</h3>
              <p className="text-sm leading-relaxed text-foreground/80">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- 07 Other projects ---------- */}
      <Section id="s7">
        <SectionHead n={7} kicker="Autres projets" title="Et ailleurs." />
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal as="figure" className="flex flex-col gap-3">
            <AdVideo src={VIDEOS.oakley.src} poster={VIDEOS.oakley.poster} label="Oakley Plantaris, Kaolin" wide />
            <figcaption className="flex flex-col gap-1 text-xs leading-relaxed">
              <span className="text-foreground">Oakley Plantaris · « Kaolin »</span>
              <span className="text-muted">Film de marque 16:9. Projet personnel, non commandé par Oakley.</span>
            </figcaption>
          </Reveal>
          <Reveal delay={150} className="flex flex-col items-start gap-6">
            <p className="max-w-sm text-sm leading-relaxed text-foreground/80">
              D&apos;autres lancements Poderm, des films de marque et des projets personnels.
            </p>
            <Link href="/" className="sr-button">
              Voir le portfolio <span className="sr-arrow" aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* ---------- Contact ---------- */}
      <section className="flex flex-col gap-8 border-t border-border px-5 py-20 sm:px-8">
        <Reveal>
          <p className="label-caps text-muted">Contact</p>
        </Reveal>
        <Reveal delay={100}>
          <a href={`mailto:${contact.email}`} className="ads-cta">
            Parlons du poste <span aria-hidden>→</span>
          </a>
        </Reveal>
        <Reveal delay={200} className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <span>{siteConfig.name}</span>
          <a className="ads-navlink" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a className="ads-navlink" href="tel:+41765057984">
            +41 76 505 79 84
          </a>
          <a className="ads-navlink" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Link className="ads-navlink" href="/">
            Portfolio
          </Link>
        </Reveal>
        <Note>Planches reconstituées à partir des livrables. Médias : livrables SOS Repair, Poderm.</Note>
      </section>
    </div>
  );
}
