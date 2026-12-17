export default function DeskBannerSection() {
  return (
    <section aria-label="Engineering philosophy" className="relative overflow-hidden bg-[#072E33]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2">
        <div className="absolute inset-y-0 right-0 w-full md:w-[34%] [mask-image:linear-gradient(to_right,transparent,black_35%,black_92%,transparent)]">
          <img src="/mahavir-desk.jpg" alt="" className="h-full w-full object-cover object-[center_12%]" />
        </div>
        <div className="absolute inset-0 bg-[#072E33]/70 md:hidden" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[260px] max-w-6xl flex-col justify-center px-4 py-10 sm:px-6 md:min-h-[320px] md:pr-[38%]">
        <span aria-hidden="true" className="text-5xl font-bold leading-none text-[#0F969C]">&ldquo;</span>
        <blockquote className="max-w-xl text-xl font-bold leading-snug tracking-tight text-[#FFFFFF] sm:text-2xl md:text-3xl">
          Driven by practical systems, continuous upskilling, and real-world software impact.
        </blockquote>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#6DD5D9]">
          Mahavir Kumar Mahato
        </p>
      </div>
    </section>
  );
}
