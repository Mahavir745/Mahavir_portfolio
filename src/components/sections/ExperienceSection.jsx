import { Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCES } from "../../data/portfolioData";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const ICONS = { zolabs: Briefcase, intern: GraduationCap };

export default function ExperienceSection() {
  return (
    <Section id="experience" labelledBy="experience-heading" tone="white">
      <SectionHeading id="experience-heading" eyebrow="Career" title="Professional Experience" />
      <div className="grid gap-5 md:grid-cols-2">
        {EXPERIENCES.map((exp, i) => {
          const Icon = ICONS[exp.id] || Briefcase;
          return (
            <Reveal key={exp.id} delay={i * 100}>
              <article className="relative h-full overflow-hidden rounded-xl border border-[#D4E3E8] bg-[#FFFFFF] p-5 shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#6DA5C0] hover:shadow-md">
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0C7075] to-[#6DA5C0]" />
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E6F1F2] text-[#0C7075]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#05161A]">{exp.role}</h3>
                      <span className="rounded-full bg-[#E1F5EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#14663F]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#0F969C]">{exp.company}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-[#294D61]">
                  {exp.highlights.map((raw) => {
                    const item = typeof raw === "string" ? { text: raw } : raw;
                    return (
                      <li key={item.text} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0C7075]" />
                        <span>
                          {item.text}
                          {item.url && (
                            <>
                              {" "}
                              <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0C7075] transition-colors hover:text-[#072E33]">
                                ({item.label})
                              </a>
                            </>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E6EEF1] pt-4">
                  {exp.stack.map((t) => (
                    <span key={t} className="rounded border border-[#D4E3E8] bg-[#F4F8F9] px-2 py-0.5 text-[11px] font-medium text-[#072E33]">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
