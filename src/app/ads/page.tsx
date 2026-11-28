import type { Metadata } from "next";
import Link from "next/link";
import { getManifest } from "@/lib/r2";
import { siteConfig } from "@/content/site-config";
import type { Project, ProjectMedia } from "@/lib/types";

/**
 * Hidden page for job applications: malowmorvan.com/ads
 *
 * It is not linked anywhere on the site and is not indexed by search engines.
 * Its sections are the projects created in /admin with the tag "ads"
 * (leave them unpublished so they stay off the home page). Order = the
 * project order in /admin. Each media can carry a caption, typed in /admin.
 *
 * Extra tag "mosaique" on a project: its media are shown as a dense grid of
 * thumbnails, without captions (e.g. every ad of a campaign).
 */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Ads vidéo IA — ${siteConfig.name}`,
  robots: { index: false, follow: false },
};

const INTRO = {
  title: "Ads vidéo IA",
  text: "Je conçois, génère et monte des publicités Meta en IA générative. Chez Poderm, marque suisse de soins des pieds, je crée l'entièreté des ads à partir des briefs d'une agence externe, des visuels au montage. Sous chaque pub : les outils utilisés et mon rôle.",
};

const HIDDEN_TAGS = ["ads", "mosaique"];

function hasTag(project: Project, tag: string) {
  return project.tags.some((t) => t.trim().toLowerCase() === tag);
}

function Media({ media, compact }: { media: ProjectMedia; compact?: boolean }) {
  if (media.type === "video") {
    return compact ? (
      <video
        className="aspect-[9/16] w-full bg-border object-cover"
        src={media.url}
        poster={media.posterUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    ) : (
      <video
        className="w-full bg-border"
        src={media.url}
        poster={media.posterUrl}
        controls
        playsInline
        preload="metadata"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={compact ? "aspect-[9/16] w-full object-cover" : "w-full h-auto"}
      src={media.url}
      alt={media.caption?.split("\n")[0] ?? ""}
      loading="lazy"
      width={media.width}
      height={media.height}
    />
  );
}

function Section({ project }: { project: Project }) {
  const mosaic = hasTag(project, "mosaique");
  const tags = project.tags.filter(
    (t) => !HIDDEN_TAGS.includes(t.trim().toLowerCase())
  );

  return (
    <section className="flex flex-col gap-6 border-t border-border pt-10">
      <div className="flex max-w-2xl flex-col gap-3">
        <h2 className="text-lg font-medium tracking-tight">{project.title}</h2>
        {(project.date || tags.length > 0) && (
          <p className="label-caps text-muted">
            {[project.date, ...tags].filter(Boolean).join(" · ")}
          </p>
        )}
        {project.description && (
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {project.description}
          </p>
        )}
      </div>

      {mosaic ? (
        <div className="grid grid-cols-4 gap-1 sm:grid-cols-6 lg:grid-cols-10">
          {project.media.map((m) => (
            <Media key={m.key} media={m} compact />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {project.media.map((m) => (
            <figure key={m.key} className="flex flex-col gap-2">
              <Media media={m} />
              {m.caption && (
                <figcaption className="whitespace-pre-line text-xs leading-relaxed text-muted">
                  {m.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

export default async function AdsPage() {
  const { projects } = await getManifest();
  const sections = projects
    .filter((p) => hasTag(p, "ads"))
    .sort((a, b) => a.order - b.order);

  const { contact } = siteConfig;

  return (
    <div lang="fr" className="flex flex-col gap-14 px-5 py-12 sm:px-8 sm:py-16">
      <header className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-2xl font-medium tracking-tight">{INTRO.title}</h1>
        <p className="text-sm leading-relaxed">{INTRO.text}</p>
      </header>

      {sections.length === 0 ? (
        <p className="label-caps text-muted">Page en préparation.</p>
      ) : (
        sections.map((project) => <Section key={project.id} project={project} />)
      )}

      <section className="flex flex-col gap-2 border-t border-border pt-10">
        <h2 className="label-caps text-muted">Contact</h2>
        <div className="flex flex-col gap-1 text-sm">
          <span>{siteConfig.name}</span>
          {contact.email && (
            <a className="hover:underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          )}
          {contact.linkedin && (
            <a
              className="hover:underline"
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          )}
          <Link className="hover:underline" href="/">
            Portfolio complet
          </Link>
        </div>
      </section>
    </div>
  );
}
