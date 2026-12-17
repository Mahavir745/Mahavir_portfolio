import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { FEATURED_PROJECTS } from "../../data/portfolioData";
import {
  AuditView,
  CaptureView,
  ChannelsView,
  ConsentView,
  EvidenceView,
  GuardrailsView,
  LifecycleView,
  LiveInterviewView,
  ReachView,
  ScheduleView,
} from "./ProductViews";

const VIEWS = {
  "zolabs-platform": [
    { id: "lifecycle", label: "Study lifecycle", desc: "Design, pilot, field, evidence", View: LifecycleView },
    { id: "interview", label: "Live interview", desc: "AI phone interview, captured live", View: LiveInterviewView },
    { id: "evidence", label: "Evidence trail", desc: "Theme to quote to recording", View: EvidenceView },
    { id: "reach", label: "Reach & languages", desc: "Who answered, in which language", View: ReachView },
  ],
  "enterprise-followup": [
    { id: "channels", label: "Channels", desc: "WhatsApp, SMS web-links, voice", View: ChannelsView },
    { id: "schedule", label: "Follow-up schedule", desc: "Automated, day by day", View: ScheduleView },
    { id: "capture", label: "Data capture", desc: "Replies become structured records", View: CaptureView },
  ],
  zolashield: [
    { id: "consent", label: "Consent", desc: "Automated consent requests", View: ConsentView },
    { id: "guardrails", label: "Guardrails", desc: "Data-handling rules, enforced", View: GuardrailsView },
    { id: "audit", label: "Audit trail", desc: "Every action on record", View: AuditView },
  ],
};

const AUTO_MS = 7000;

export default function FeaturedShowcase() {
  const [p, setP] = useState(0);
  const [v, setV] = useState(0);
  const [manual, setManual] = useState(false);
  const projectTabs = useRef([]);
  const project = FEATURED_PROJECTS[p];
  const views = VIEWS[project.id];
  const { View } = views[v];
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const auto = !manual && !reduced;

  const selectProject = (i) => {
    setP(i);
    setV(0);
    setManual(false);
  };

  const onProjectKey = (e) => {
    const last = FEATURED_PROJECTS.length - 1;
    let next = null;
    if (e.key === "ArrowRight") next = p === last ? 0 : p + 1;
    if (e.key === "ArrowLeft") next = p === 0 ? last : p - 1;
    if (next === null) return;
    e.preventDefault();
    selectProject(next);
    projectTabs.current[next]?.focus();
  };

  return (
    <div className="space-y-5">
      <div role="tablist" aria-label="Featured projects" onKeyDown={onProjectKey} className="grid gap-2 sm:grid-cols-3">
        {FEATURED_PROJECTS.map((item, i) => {
          const selected = i === p;
          return (
            <button
              key={item.id}
              ref={(el) => (projectTabs.current[i] = el)}
              role="tab"
              type="button"
              id={`project-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="project-stage"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectProject(i)}
              className={`relative overflow-hidden rounded-xl border px-4 py-3 text-left transition-[border-color,box-shadow,background-color] duration-300 ${
                selected ? "border-[#0C7075] bg-[#072E33] shadow-md" : "border-[#D4E3E8] bg-[#FFFFFF] hover:border-[#6DA5C0]"
              }`}
            >
              <span className={`text-[10px] font-semibold uppercase tracking-widest ${selected ? "text-[#6DD5D9]" : "text-[#0F969C]"}`}>
                {String(i + 1).padStart(2, "0")}{item.tag ? ` · ${item.tag}` : ""}
              </span>
              <span className={`mt-0.5 block text-sm font-bold leading-snug ${selected ? "text-[#FFFFFF]" : "text-[#05161A]"}`}>{item.title}</span>
            </button>
          );
        })}
      </div>

      <div
        id="project-stage"
        role="tabpanel"
        aria-labelledby={`project-tab-${project.id}`}
        className="overflow-hidden rounded-2xl border border-[#D4E3E8] bg-[#FFFFFF] shadow-sm"
      >
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
        <div key={project.id} className="panel-in flex min-w-0 flex-col gap-4 p-5 lg:border-r lg:border-[#E6EEF1]">
          <p className="text-sm leading-relaxed text-[#05161A]">{project.short}</p>

          <div role="tablist" aria-label={`${project.title} views`} className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {views.map((item, i) => {
              const selected = i === v;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => {
                    setV(i);
                    setManual(true);
                  }}
                  className={`relative min-w-[190px] shrink-0 overflow-hidden rounded-lg border px-3 py-2.5 text-left transition-[border-color,background-color] duration-300 lg:min-w-0 ${
                    selected ? "border-[#0C7075] bg-[#E6F1F2]" : "border-[#E6EEF1] bg-[#F4F8F9] hover:border-[#6DA5C0]"
                  }`}
                >
                  <span className="block text-xs font-bold text-[#05161A]">{item.label}</span>
                  <span className="block text-[11px] text-[#294D61]">{item.desc}</span>
                  {selected && auto && (
                    <span
                      key={`${p}-${v}`}
                      aria-hidden="true"
                      onAnimationEnd={() => setV((cur) => (cur + 1) % views.length)}
                      className="progress-fill absolute inset-x-0 bottom-0 h-0.5 bg-[#0C7075]"
                      style={{ animationDuration: `${AUTO_MS}ms` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

        </div>

        <div className="flex min-w-0 flex-col bg-[#EAF1F4]">
          <div className="flex items-center gap-2 border-b border-[#D4E3E8] bg-[#FFFFFF] px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="block h-2.5 w-2.5 rounded-full bg-[#E5B3A8]" />
              <i className="block h-2.5 w-2.5 rounded-full bg-[#EBD79A]" />
              <i className="block h-2.5 w-2.5 rounded-full bg-[#A8D9B8]" />
            </span>
            <span className="mx-auto text-[11px] font-semibold text-[#294D61]">{project.window}</span>
            <span className="rounded-full bg-[#F4F8F9] px-2 py-0.5 text-[10px] font-semibold text-[#294D61]">Interactive demo</span>
          </div>
          <div key={`${p}-${v}`} className="panel-in flex flex-1 flex-col">
            <View />
          </div>
        </div>
      </div>

      <div key={`${project.id}-strip`} className="panel-in grid gap-3 border-t border-[#E6EEF1] bg-[#FFFFFF] p-4 sm:grid-cols-2 sm:p-5">
        <div className="rounded-lg bg-[#FDF3E3] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#8A5A00]">The problem</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#05161A]/85">{project.problem}</p>
        </div>
        <div className="rounded-lg bg-[#E6F1F2] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#0C7075]">What I built</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#05161A]/85">{project.built}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
          <div className="flex flex-wrap gap-1.5">
            {project.facts.map((f) => (
              <span key={f} className="rounded border border-[#D4E3E8] bg-[#F4F8F9] px-2 py-0.5 text-[11px] font-medium text-[#072E33]">{f}</span>
            ))}
          </div>
          <div className="flex gap-4">
            {project.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C7075] transition-colors hover:text-[#072E33]">
                {l.label}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
