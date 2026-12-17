import { JOURNEY_STEPS as STEPS_LATEST_FIRST } from "../../data/portfolioData";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

// Data is stored latest-first; the timeline reads oldest-first (01 = starting point).
const STEPS = [...STEPS_LATEST_FIRST].reverse();

function Connector({ toRight }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="hidden h-10 w-full md:block">
      <path
        d={toRight ? "M 25 0 C 25 30, 75 10, 75 40" : "M 75 0 C 75 30, 25 10, 25 40"}
        fill="none"
        stroke="#6DA5C0"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function JourneySection() {
  return (
    <Section id="journey" labelledBy="journey-heading">
      <SectionHeading
        id="journey-heading"
        eyebrow="Story"
        title="My Journey & Story"
        subtitle="Ascending Order — From Starting Point to Present"
      />
      <ol className="mx-auto max-w-5xl">
        {STEPS.map((step, i) => {
          const right = i % 2 === 1;
          const last = i === STEPS.length - 1;
          return (
            <li key={step.id}>
              <Reveal>
                <div className="grid items-center md:grid-cols-2 md:gap-10">
                  <article
                    className={`flex gap-3 rounded-xl border bg-[#FFFFFF] p-5 shadow-xs ${
                      last ? "border-[#0C7075] shadow-md" : "border-[#D4E3E8]"
                    } ${right ? "md:col-start-2 md:row-start-1" : ""}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0C7075] text-xs font-bold text-[#FFFFFF]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold leading-snug text-[#05161A] sm:text-base">{step.title}</h3>
                      {step.place && <p className="text-xs font-medium text-[#0F969C]">{step.place}</p>}
                      <p className="text-xs leading-relaxed text-[#294D61] sm:text-sm">{step.description}</p>
                    </div>
                  </article>

                  <div
                    aria-hidden="true"
                    className={`hidden select-none flex-col items-center justify-center md:flex ${right ? "md:col-start-1 md:row-start-1" : ""}`}
                  >
                    <span className="text-7xl font-bold leading-none tracking-tighter text-[#D4E3E8]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6DA5C0]">{step.tag}</span>
                  </div>
                </div>
              </Reveal>
              {!last && (
                <>
                  <Connector toRight={!right} />
                  <div className="h-3 md:hidden" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
