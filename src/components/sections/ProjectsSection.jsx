import { useEffect, useState } from "react";
import { ExternalLink, Github, Smartphone, Star } from "lucide-react";
import { GITHUB_PROFILE_URL, OPEN_SOURCE_REPOS } from "../../data/portfolioData";
import FeaturedShowcase from "./FeaturedShowcase";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const STARS_URL = "https://api.github.com/users/Mahavir745/repos?per_page=100";

const CHIP_TONES = {
  React: "bg-[#E3F2FA] text-[#0B5E80] border-[#BFE0F1]",
  JavaScript: "bg-[#FBF3D0] text-[#7A5B00] border-[#F0E3A0]",
  "Zoho Creator": "bg-[#ECE6F8] text-[#4B2F94] border-[#D6CBEF]",
  Voice: "bg-[#E1F5EC] text-[#14663F] border-[#BFE6D3]",
};
const DEFAULT_CHIP = "bg-[#F4F8F9] text-[#294D61] border-[#D4E3E8]";
const linkClass =
  "inline-flex items-center gap-1 text-xs font-semibold text-[#0C7075] transition-colors hover:text-[#072E33]";
const cardClass =
  "group flex h-full flex-col overflow-hidden rounded-xl border border-[#D4E3E8] bg-[#FFFFFF] shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#6DA5C0] hover:shadow-md";

function formatUpdated(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

export default function ProjectsSection() {
  // GitHub metadata is an optional extra: cards render fully without it.
  const [meta, setMeta] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    fetch(STARS_URL, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } })
      .then((res) => (res.ok ? res.json() : []))
      .then((payload) => {
        if (Array.isArray(payload)) {
          setMeta(Object.fromEntries(payload.map((r) => [r.name, { stars: r.stargazers_count, pushed: r.pushed_at }])));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <>
      <Section id="projects" labelledBy="projects-heading">
        <SectionHeading id="projects-heading" eyebrow="Work" title="Featured Projects" subtitle="Production systems and platforms" />
        <Reveal>
          <FeaturedShowcase />
        </Reveal>
      </Section>

      <Section id="repositories" labelledBy="repos-heading" tone="tint">
        <div className="mb-7 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="space-y-1.5 text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F969C]">GitHub</p>
            <h2 id="repos-heading" className="text-2xl font-bold tracking-tight text-[#05161A] sm:text-3xl">
              Open Source &amp; GitHub Repositories
            </h2>
            <p className="text-sm font-medium text-[#294D61]">Recent builds, newest first</p>
          </div>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#072E33] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0C7075]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub profile
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OPEN_SOURCE_REPOS.map((repo, index) => {
            const updated = formatUpdated(meta[repo.name]?.pushed || repo.updated);
            const starCount = meta[repo.name]?.stars;
            return (
              <Reveal key={repo.name} delay={(index % 3) * 80}>
                <article className={cardClass}>
                  <div className="relative">
                    <ProjectCover variant={repo.cover} className="h-28" />
                    <span className="absolute left-3 top-3 rounded-full bg-[#FFFFFF]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#072E33]">
                      {repo.kind}
                    </span>
                    {index < 3 && (
                      <span className="absolute right-3 top-3 rounded-full bg-[#14A06A] px-2 py-0.5 text-[10px] font-semibold text-[#FFFFFF]">
                        New
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="flex min-w-0 items-center gap-2 text-sm font-bold text-[#05161A]">
                        {repo.url ? (
                          <Github className="h-4 w-4 shrink-0 text-[#0C7075]" aria-hidden="true" />
                        ) : (
                          <Smartphone className="h-4 w-4 shrink-0 text-[#0C7075]" aria-hidden="true" />
                        )}
                        <span className="break-words">{repo.name}</span>
                      </h3>
                      {starCount > 0 && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#294D61]">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {starCount}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#294D61]">{repo.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {repo.chips.map((c) => (
                        <span key={c} className={`rounded border px-2 py-0.5 text-[10px] font-medium ${CHIP_TONES[c] || DEFAULT_CHIP}`}>
                          {c}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E6EEF1] pt-4">
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {repo.url && (
                          <a href={repo.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            <Github className="h-3 w-3" aria-hidden="true" />
                            Source code
                          </a>
                        )}
                        {repo.live && (
                          <a href={repo.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            {repo.url ? "Live demo" : "Visit ZoLabs.ai"}
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      {updated && <span className="text-[11px] font-medium text-[#294D61]">{updated}</span>}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}
