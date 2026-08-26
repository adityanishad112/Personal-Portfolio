import { FiGithub, FiExternalLink } from "react-icons/fi";
import {
  LuStore,
  LuBrain,
  LuShield,
  LuRecycle,
  LuMessageCircle,
  LuFolderGit2,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { projects, type Project } from "@/lib/data";

const projIcons: Record<string, IconType> = {
  store: LuStore,
  brain: LuBrain,
  shield: LuShield,
  recycle: LuRecycle,
  chat: LuMessageCircle,
};

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const Icon = projIcons[p.iconKey] ?? LuFolderGit2;
  const hasLinks = Boolean(p.repoUrl || p.liveUrl);

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="card card-hover group flex h-full flex-col overflow-hidden">
        {/* Header banner */}
        <div
          className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${p.accent}`}
        >
          <div className="absolute inset-0 bg-grid-faint bg-[size:26px_26px] opacity-40" />
          <Icon className="relative h-16 w-16 text-white/90 drop-shadow-lg transition-transform duration-500 group-hover:scale-110" />
          <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
            {p.type}
          </span>
          <span className="absolute right-4 top-4 text-xs font-semibold text-white/70">
            {p.year}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
          <p className="mt-1 text-sm font-medium text-accent-soft">{p.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {p.description}
          </p>

          {p.featured && p.highlights.length > 0 && (
            <ul className="mt-4 space-y-2">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-slate-400">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gradient" />
                  <span className="leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech */}
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-4 py-2 text-xs"
              >
                Live Demo
                <FiExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {p.repoUrl && (
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-4 py-2 text-xs"
              >
                <FiGithub className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}
            {!hasLinks && p.note && (
              <span className="text-xs font-medium text-slate-500">{p.note}</span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      {/* soft top divider glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.08),transparent_60%)]"
      />
      <div className="container-wide">
        <SectionHeading
          eyebrow="Projects"
          title={
            <>
              Things I&apos;ve <span className="gradient-text">built &amp; shipped</span>
            </>
          }
          subtitle="From production-ready platforms to hackathon builds — a selection of what I've designed and delivered end to end."
        />

        {/* Featured */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>

        {/* More */}
        {others.length > 0 && (
          <>
            <Reveal className="mt-16">
              <h3 className="font-display text-lg font-semibold text-slate-300">
                More projects
              </h3>
            </Reveal>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p, i) => (
                <ProjectCard key={p.title} p={p} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
