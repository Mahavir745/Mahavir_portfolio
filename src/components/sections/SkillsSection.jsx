import { BadgeCheck, Blocks, Cloud, Code2, Sparkles, Wrench } from "lucide-react";
import {
  SiAnthropic,
  SiFastapi,
  SiGit,
  SiGithub,
  SiJavascript,
  SiLinux,
  SiPostman,
  SiPython,
  SiReact,
  SiTypescript,
  SiZoho,
} from "react-icons/si";
import { SKILL_GROUPS } from "../../data/portfolioData";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const SKILL_ICONS = {
  "Zoho Creator": SiZoho,
  "Zoho Catalyst": SiZoho,
  "Zoho CRM": SiZoho,
  "Zoho Cliq": SiZoho,
  "React.js": SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  FastAPI: SiFastapi,
  "OpenAI/GPT": Sparkles,
  Claude: SiAnthropic,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  Linux: SiLinux,
};

const GROUP_ICONS = {
  "zoho-cloud": Cloud,
  "dev-ai": Code2,
  tools: Wrench,
  domain: BadgeCheck,
};

function SkillChip({ name, dark }) {
  const Icon = SKILL_ICONS[name] || Blocks;
  return (
    <li
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium ${
        dark
          ? "border-[#FFFFFF]/15 bg-[#FFFFFF]/10 text-[#FFFFFF]"
          : "border-[#D4E3E8] bg-[#F4F8F9] text-[#072E33]"
      }`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${dark ? "text-[#6DD5D9]" : "text-[#0C7075]"}`} aria-hidden="true" />
      {name}
    </li>
  );
}

function SkillGroup({ group, index, featured }) {
  const GroupIcon = GROUP_ICONS[group.id] || Blocks;
  return (
    <article
      className={`h-full rounded-xl border p-5 ${
        featured
          ? "border-[#072E33] bg-gradient-to-br from-[#05161A] via-[#072E33] to-[#0C7075] text-[#FFFFFF] shadow-sm"
          : "border-[#D4E3E8] bg-[#FFFFFF] shadow-xs"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            featured ? "bg-[#FFFFFF]/12 text-[#FFFFFF]" : "bg-[#E6F1F2] text-[#0C7075]"
          }`}
        >
          <GroupIcon className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className={`text-[10px] font-semibold uppercase tracking-widest ${featured ? "text-[#6DD5D9]" : "text-[#0F969C]"}`}>
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className={`text-sm font-bold ${featured ? "text-[#FFFFFF]" : "text-[#05161A]"}`}>{group.category}</h3>
          <p className={`mt-0.5 text-xs leading-relaxed ${featured ? "text-[#FFFFFF]/75" : "text-[#294D61]"}`}>{group.blurb}</p>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <SkillChip key={skill} name={skill} dark={featured} />
        ))}
      </ul>
    </article>
  );
}

export default function SkillsSection() {
  const [primary, ...rest] = SKILL_GROUPS;
  return (
    <Section id="skills" labelledBy="skills-heading">
      <SectionHeading id="skills-heading" eyebrow="Stack" title="Technical Skills" subtitle="Platforms, languages and practices I use in production" />
      <div className="grid gap-5 md:grid-cols-3">
        <Reveal className="md:col-span-3">
          <SkillGroup group={primary} index={0} featured />
        </Reveal>
        {rest.map((group, i) => (
          <Reveal key={group.id} delay={i * 90}>
            <SkillGroup group={group} index={i + 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
