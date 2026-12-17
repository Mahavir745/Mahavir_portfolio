import { ArrowUpRight, Check } from "lucide-react";
import { DOZAI } from "../../data/portfolioData";
import DozaiWorkspace from "./DozaiWorkspace";
import Reveal from "./Reveal";

export default function DozaiSection() {
  return (
    <section
      id="dozai"
      aria-labelledby="dozai-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#05161A] via-[#072E33] to-[#0C7075] py-12 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.2fr] lg:gap-10">
        <Reveal>
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6DD5D9]">
              <span className="relative flex h-2 w-2">
                <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-[#3DDC97]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3DDC97]" />
              </span>
              Now building at EdZola
            </p>
            <h2 id="dozai-heading" className="text-2xl font-bold leading-tight tracking-tight text-[#FFFFFF] sm:text-3xl">
              {DOZAI.title}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#FFFFFF]/80">{DOZAI.text}</p>

            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[#FFFFFF]/60">Every mission has five parts</p>
              <ul className="flex flex-wrap gap-2">
                {DOZAI.parts.map((part, i) => (
                  <li key={part} className="inline-flex items-center gap-2 rounded-md border border-[#FFFFFF]/15 bg-[#FFFFFF]/10 px-2.5 py-1.5 text-xs font-medium text-[#FFFFFF]">
                    <span className="text-[10px] font-bold text-[#6DD5D9]">{String(i + 1).padStart(2, "0")}</span>
                    {part}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="space-y-2">
              {DOZAI.safeguards.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#FFFFFF]/85">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#3DDC97]/20 text-[#3DDC97]">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={DOZAI.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#072E33] transition-colors hover:bg-[#6DD5D9]"
            >
              Explore DozAI
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <DozaiWorkspace />
        </Reveal>
      </div>
    </section>
  );
}
