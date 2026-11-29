import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getManifest } from "@/lib/r2";
import { siteConfig } from "@/content/site-config";
import type { Project, ProjectMedia } from "@/lib/types";
import { AdVideo, CountUp, KineticTitle, Marquee, Reveal, ScrollProgress } from "./ads-motion";

/**
 * Hidden page for job applications: malowmorvan.com/ads
 *
 * It is not linked anywhere on the site and is not indexed by search engines.
 * Its sections are the projects created in /admin with the tag "ads"
 * (leave them unpublished so they stay off the home page). Order = the
 * project order in /admin. Each media can carry a caption, typed in /admin.
 *
 * Extra tag "mosaique" on a project: its media are shown as a dense grid of
 * thumbnails, without captions (e.g. every ad of a campaign). Those thumbnails
 * also feed the moving strip at the top of the page.
 *
 * A section whose only media is a video, or a video whose file name contains
 * "16x9", is shown in wide 16:9 format.
 *
 * Look: dark, cinematic (the .ads-page rules in globals.css switch the colours
 * for this page only). Motion lives in ./ads-motion.tsx.
 */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `De la 3D à l'ad — ${siteConfig.name}`,
  robots: { index: false, follow: false },
};

const INTRO = {
  kicker: "Malow Morvan — direction artistique & création 3D / IA",
  title: "De la 3D à l'ad",
  text: "Chez Poderm, marque suisse de soins des pieds, chaque lancement de gamme passe par la même chaîne : toutes les images et vidéos de la communication de la gamme, de la 3D du produit jusqu'à l'ad Meta. Les ads, créées à partir des briefs d'une agence externe, n'en sont qu'une partie. Sous chaque création : les outils utilisés et le rôle tenu.",
};

/** Everything one range launch needs, all produced in-house (shown as an animated chain). */
const LAUNCH_CHAIN = [
  { title: "3D du produit", text: "Le produit modélisé, base de toutes les images" },
  { title: "Key visuals", text: "Images de campagne, en 3D et en IA générative" },
  { title: "Ads Meta", text: "Vidéos et visuels fixes, déclinés en FR, DE, EN" },
  { title: "Site web", text: "Headers et visuels produit" },
  { title: "Newsletters", text: "Images des e-mails" },
  { title: "Réseaux sociaux", text: "Posts et vidéos organiques" },
  { title: "Formation interne", text: "Vidéos de formation des équipes" },
  { title: "Pharmacies", text: "Vidéos à destination des pharmacies" },
  { title: "Salons", text: "Visuels du stand" },
];

const HIDDEN_TAGS = ["ads", "mosaique"];

function hasTag(project: Project, tag: string) {
  return project.tags.some((t) => t.trim().toLowerCase() === tag);
}

const pad = (n: number) => String(n).padStart(2, "0");
const firstLine = (m: ProjectMedia) => m.caption?.split("\n")[0] ?? "";

function isWide(project: Project, media: ProjectMedia) {
  if (media.type !== "video") return false;
  return project.media.length === 1 || /16x9/i.test(media.key);
}

function Caption({ media }: { media: ProjectMedia }) {
  if (!media.caption) return null;
  const [title, ...rest] = media.caption.split("\n");
  return (
    <figcaption className="flex flex-col gap-1 pt-3 text-xs leading-relaxed">
      <span className="text-foreground">{title}</span>
      {rest.map((line, i) => (
        <span key={i} className="text-muted">
          {line}
        </span>
      ))}
    </figcaption>
  );
}

function MediaCard({ project, media, index }: { project: Project; media: ProjectMedia; index: number }) {
  const wide = isWide(project, media);
  return (
    <Reveal
      as="figure"
      delay={(index % 4) * 90}
      className={
        wide
          ? "w-full sm:col-span-full"
          : "w-[72vw] shrink-0 snap-start sm:w-auto"
      }
    >
      {media.type === "video" ? (
        <AdVideo src={media.url} label={firstLine(media)} wide={wide} />
      ) : (
        <div className="ads-video aspect-[9/16]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.url}
            alt={firstLine(media)}
            loading="lazy"
            width={media.width}
            height={media.height}
          />
        </div>
      )}
      <Caption media={media} />
    </Reveal>
  );
}

function SectionHeader({ project, number, total }: { project: Project; number: number; total: number }) {
  const tags = project.tags.filter((t) => !HIDDEN_TAGS.includes(t.trim().toLowerCase()));
  return (
    <Reveal as="header" className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
      <div className="flex items-baseline gap-3">
        <span className="ads-number">{pad(number)}</span>
        <span className="label-caps text-muted">/ {pad(total)}</span>
      </div>
      <h2 className="text-balance text-3xl font-medium leading-[1.05] tracking-tight sm:text-4xl">
        {project.title}
      </h2>
      {(project.date || tags.length > 0) && (
        <p className="label-caps text-muted">{[project.date, ...tags].filter(Boolean).join(" · ")}</p>
      )}
      {project.description && (
        <p className="max-w-md whitespace-pre-line text-sm leading-relaxed text-foreground/80">
          {project.description}
        </p>
      )}
    </Reveal>
  );
}

function Section({ project, number, total }: { project: Project; number: number; total: number }) {
  const allWide = project.media.every((m) => isWide(project, m));
  return (
    <section
      id={`s${number}`}
      className="grid scroll-mt-20 gap-10 border-t border-border px-5 pt-14 pb-24 sm:px-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16"
    >
      <SectionHeader project={project} number={number} total={total} />
      <div
        className={
          allWide
            ? "flex flex-col gap-10"
            : "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-12 sm:overflow-visible sm:px-0 md:grid-cols-3 2xl:grid-cols-4"
        }
      >
        {project.media.map((m, i) => (
          <MediaCard key={m.key} project={project} media={m} index={i} />
        ))}
      </div>
    </section>
  );
}

function MosaicSection({ project, number, total }: { project: Project; number: number; total: number }) {
  return (
    <section
      id={`s${number}`}
      className="flex scroll-mt-20 flex-col gap-10 border-t border-border px-5 pt-14 pb-24 sm:px-8"
    >
      <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-5">
          <div className="flex items-baseline gap-3">
            <span className="ads-number">{pad(number)}</span>
            <span className="label-caps text-muted">/ {pad(total)}</span>
          </div>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{project.title}</h2>
          {project.description && (
            <p className="max-w-md whitespace-pre-line text-sm leading-relaxed text-foreground/80">
              {project.description}
            </p>
          )}
        </div>
        <CountUp value={project.media.length} className="ads-giant" />
      </Reveal>
      <div className="grid grid-cols-4 gap-1 sm:grid-cols-6 lg:grid-cols-10">
        {project.media.map((m, i) => (
          <MosaicTile key={m.key} media={m} index={i} />
        ))}
      </div>
    </section>
  );
}

function MosaicTile({ media, index }: { media: ProjectMedia; index: number }) {
  // Wave: the delay follows the diagonal of a 10-column grid.
  const delay = ((index % 10) + Math.floor(index / 10)) * 35;
  return (
    <Reveal delay={delay} className="ads-tile">
      {media.type === "video" ? (
        <video src={media.url} autoPlay muted loop playsInline preload="metadata" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.url} alt="" loading="lazy" width={media.width} height={media.height} />
      )}
    </Reveal>
  );
}

export default async function AdsPage() {
  const { projects } = await getManifest();
  const sections = projects.filter((p) => hasTag(p, "ads")).sort((a, b) => a.order - b.order);

  const mosaic = sections.find((p) => hasTag(p, "mosaique"));
  const strip = (mosaic?.media ?? []).filter((m) => m.type === "image").map((m) => m.url);
  const adCount = mosaic?.media.length ?? 0;
  const videoCount = sections
    .filter((p) => !hasTag(p, "mosaique"))
    .reduce((n, p) => n + p.media.filter((m) => m.type === "video").length, 0);

  const { contact } = siteConfig;

  return (
    <div lang="fr" className="ads-page">
      <ScrollProgress />

      {/* ---------- Hero ---------- */}
      <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-12 pt-14 sm:pt-20">
        <div className="flex flex-col gap-8 px-5 sm:px-8">
          <p className="ads-fade label-caps text-muted" style={{ "--d": "0ms" } as CSSProperties}>
            {INTRO.kicker}
          </p>
          <KineticTitle text={INTRO.title} className="ads-title" />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,36rem)_1fr] lg:items-end">
            <p
              className="ads-fade max-w-xl text-base leading-relaxed text-foreground/80"
              style={{ "--d": "450ms" } as CSSProperties}
            >
              {INTRO.text}
            </p>
            <dl
              className="ads-fade flex flex-wrap gap-x-10 gap-y-4 lg:justify-end"
              style={{ "--d": "600ms" } as CSSProperties}
            >
              {adCount > 0 && (
                <div className="flex flex-col">
                  <dt className="label-caps order-2 text-muted">ads pour une seule gamme</dt>
                  <dd className="ads-stat">
                    <CountUp value={adCount} />
                  </dd>
                </div>
              )}
              {videoCount > 0 && (
                <div className="flex flex-col">
                  <dt className="label-caps order-2 text-muted">vidéos à voir ici</dt>
                  <dd className="ads-stat">
                    <CountUp value={videoCount} />
                  </dd>
                </div>
              )}
              <div className="flex flex-col">
                <dt className="label-caps order-2 text-muted">langues déclinées</dt>
                <dd className="ads-stat">FR·DE·EN</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Marquee images={strip} />
          {sections.length > 0 && (
            <nav
              aria-label="Sections"
              className="ads-fade flex flex-wrap gap-x-6 gap-y-2 px-5 pb-6 sm:px-8"
              style={{ "--d": "800ms" } as CSSProperties}
            >
              {sections.map((p, i) => (
                <a key={p.id} href={`#s${i + 1}`} className="ads-navlink label-caps">
                  <span className="text-muted">{pad(i + 1)}</span> {p.title}
                </a>
              ))}
            </nav>
          )}
        </div>
      </section>

      {/* ---------- One launch, every asset ---------- */}
      <section className="flex flex-col gap-10 border-t border-border px-5 pt-14 pb-24 sm:px-8">
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <p className="label-caps text-muted">Le poste</p>
          <h2 className="text-balance text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            Un lancement de gamme, tous les supports.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-foreground/80">
            Une seule chaîne de création, du premier rendu 3D du produit à tous les points de contact de la
            marque. Les ads présentées ici en sont la partie la plus visible.
          </p>
        </Reveal>
        <ol className="ads-chain grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9">
          {LAUNCH_CHAIN.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="ads-chain-step">
              <span className="label-caps text-muted">{pad(i + 1)}</span>
              <span className="text-base font-medium leading-tight">{step.title}</span>
              <span className="text-xs leading-relaxed text-muted">{step.text}</span>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ---------- Sections ---------- */}
      {sections.length === 0 ? (
        <p className="label-caps px-5 py-24 text-muted sm:px-8">Page en préparation.</p>
      ) : (
        sections.map((project, i) =>
          hasTag(project, "mosaique") ? (
            <MosaicSection key={project.id} project={project} number={i + 1} total={sections.length} />
          ) : (
            <Section key={project.id} project={project} number={i + 1} total={sections.length} />
          )
        )
      )}

      {/* ---------- Contact ---------- */}
      <section className="flex flex-col gap-8 border-t border-border px-5 py-20 sm:px-8">
        <Reveal>
          <p className="label-caps text-muted">Contact</p>
        </Reveal>
        <Reveal delay={100}>
          {contact.email ? (
            <a href={`mailto:${contact.email}`} className="ads-cta">
              Travaillons ensemble <span aria-hidden>→</span>
            </a>
          ) : (
            <span className="ads-cta">{siteConfig.name}</span>
          )}
        </Reveal>
        <Reveal delay={200} className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <span>{siteConfig.name}</span>
          {contact.email && (
            <a className="ads-navlink" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          )}
          {contact.linkedin && (
            <a className="ads-navlink" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          <Link className="ads-navlink" href="/">
            Portfolio complet
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
