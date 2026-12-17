export default function Section({ id, labelledBy, tone = "plain", children }) {
  const band =
    tone === "tint"
      ? "border-y border-[#D4E3E8] bg-[#EAF1F4]"
      : tone === "white"
        ? "border-y border-[#E6EEF1] bg-[#FFFFFF]"
        : "";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${band} py-10 sm:py-12`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}
