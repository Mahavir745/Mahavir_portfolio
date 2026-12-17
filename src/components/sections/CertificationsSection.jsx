import { CERTIFICATIONS } from "../../data/portfolioData";
import HexBadge from "./HexBadge";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export default function CertificationsSection() {
  return (
    <Section id="certifications" labelledBy="certifications-heading" tone="white">
      <SectionHeading id="certifications-heading" eyebrow="Credentials" title="Certifications & Badges" />
      <div className="grid gap-4 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 90}>
          <article className="flex h-full items-center gap-5 rounded-xl border border-[#D4E3E8] bg-gradient-to-br from-[#FFFFFF] to-[#F4F8F9] p-5 shadow-xs transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#6DA5C0] hover:shadow-md">
            <HexBadge id={cert.id} className="h-20 w-20 shrink-0" />
            <div className="min-w-0 space-y-1">
              <h3 className="text-base font-bold leading-snug text-[#05161A]">{cert.title}</h3>
              <p className="text-xs text-[#294D61]">
                {cert.issuer}
                {cert.id === "claude-foundation" ? " (Credly Verified)" : ""}
              </p>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block rounded-md border border-[#D4E3E8] px-3 py-1 text-xs font-semibold text-[#072E33] transition-colors hover:border-[#0C7075] hover:text-[#0C7075]"
              >
                {cert.id === "claude-foundation" ? "Verify on Credly" : "View Certificate"}
              </a>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
