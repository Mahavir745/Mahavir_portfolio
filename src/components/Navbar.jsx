export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D4E3E8] bg-[#FFFFFF]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/mahavir-hero.jpg"
            alt=""
            className="h-8 w-8 shrink-0 rounded-full border border-[#6DA5C0] object-cover object-top"
          />
          <span className="text-sm font-bold tracking-tight text-[#05161A]">Mahavir Kumar Mahato</span>
        </a>
        <a
          href="#contact"
          className="rounded-md bg-[#072E33] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0C7075]"
        >
          Get in Touch
        </a>
      </div>
    </header>
  );
}
