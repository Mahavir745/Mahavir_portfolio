export default function SectionHeading({ id, title, subtitle, eyebrow }) {
  return (
    <div className="mb-7 space-y-1.5 text-center">
      {eyebrow && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F969C]">{eyebrow}</p>
      )}
      <h2 id={id} className="text-2xl font-bold tracking-tight text-[#05161A] sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="text-sm font-medium text-[#294D61]">{subtitle}</p>}
      <span aria-hidden="true" className="mx-auto block h-0.5 w-10 rounded-full bg-gradient-to-r from-[#0C7075] to-[#6DA5C0]" />
    </div>
  );
}
