import { Mic, ShieldCheck, Workflow } from "lucide-react";
import { SERVICES } from "../../data/portfolioData";
import Reveal from "./Reveal";

const ICONS = { zoho: Workflow, voice: Mic, compliance: ShieldCheck };

export default function ServicesSection() {
  return (
    <section aria-label="What I build" className="relative z-20 -mt-8 px-4 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
        {SERVICES.map((item, i) => {
          const Icon = ICONS[item.id];
          return (
            <Reveal key={item.id} delay={i * 80}>
              <article className="flex h-full gap-4 rounded-xl border border-[#D4E3E8] bg-[#FFFFFF] p-5 shadow-md transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#6DA5C0]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#072E33] to-[#0C7075] text-[#FFFFFF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-sm font-bold text-[#05161A]">{item.title}</h2>
                  <p className="text-xs leading-relaxed text-[#294D61]">{item.text}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
