import { useEffect, useMemo, useState } from "react";
import { CERTIFICATIONS, HERO_DATA } from "../../data/portfolioData";
import HexBadge from "./HexBadge";

function CountUp({ value }) {
  const parsed = useMemo(() => {
    const m = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
    return m ? { pre: m[1], num: Number(m[2]), post: m[3], dec: (m[2].split(".")[1] || "").length } : null;
  }, [value]);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!parsed) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(parsed.num);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 900, 1);
      setN(parsed.num * (1 - (1 - t) ** 3));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Guarantee the final value even if frames are throttled (background tab).
    const done = setTimeout(() => setN(parsed.num), 1400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, [parsed]);

  if (!parsed) return value;
  return `${parsed.pre}${n.toFixed(parsed.dec)}${parsed.post}`;
}

export default function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden bg-[#F4F8F9]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(#C9DCE3 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to right, black, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to right, black, transparent 70%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0F969C]/10 blur-3xl" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2">
        <div className="absolute inset-y-0 right-0 w-full sm:w-[48%] [mask-image:linear-gradient(to_right,transparent,black_38%,black_94%,transparent)]">
          <img src="/mahavir-hero.jpg" alt="" className="h-full w-full object-cover object-[center_18%]" />
        </div>
        <div className="absolute inset-0 bg-[#F4F8F9]/60 sm:hidden" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[440px] w-full max-w-6xl items-center px-4 pb-16 pt-10 sm:px-6 sm:pb-20">
        <div className="max-w-md space-y-5 lg:max-w-lg">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#D4E3E8] bg-[#FFFFFF]/85 px-3 py-1 text-[11px] font-medium text-[#072E33]">
            <span className="relative flex h-2 w-2">
              <span className="ring-pulse absolute inline-flex h-full w-full rounded-full bg-[#14A06A]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#14A06A]" />
            </span>
            {HERO_DATA.badge}
          </p>
          <h1 id="hero-heading" className="text-4xl font-bold leading-[1.05] tracking-tight text-[#05161A] sm:text-5xl lg:text-6xl">
            Mahavir Kumar Mahato
          </h1>
          <p className="text-sm leading-relaxed text-[#294D61] sm:text-base">{HERO_DATA.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#journey" className="rounded-md bg-[#072E33] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0C7075]">
              Explore My Journey
            </a>
            <a href="#projects" className="rounded-md border border-[#6DA5C0] bg-[#FFFFFF]/80 px-5 py-2.5 text-xs font-semibold text-[#072E33] transition-colors hover:border-[#0C7075]">
              View Projects
            </a>
          </div>
          <dl className="grid max-w-md grid-cols-3 items-stretch gap-3 pt-2">
            {HERO_DATA.stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-[#D4E3E8] bg-[#FFFFFF]/85 px-3 py-2.5 backdrop-blur-sm">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-lg font-bold leading-none text-[#05161A]">
                  <CountUp value={stat.value} />
                </dd>
                <p aria-hidden="true" className="mt-1 text-[10px] font-medium leading-tight text-[#294D61]">
                  {stat.label}
                </p>
              </div>
            ))}
            <a
              href={CERTIFICATIONS[0].url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Claude Certified Developer, verify on Credly"
              className="-my-5 flex items-center justify-center drop-shadow-[0_6px_12px_rgba(5,22,26,0.25)] transition-transform duration-300 hover:scale-105"
            >
              <HexBadge id="claude-foundation" className="h-[104px] w-[104px]" />
            </a>
          </dl>
        </div>
      </div>

    </section>
  );
}
