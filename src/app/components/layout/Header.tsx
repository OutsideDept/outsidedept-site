// src/components/layout/Header.tsx

export function Header() {
  return (
    <header className="border-b border-neutral-900/80 bg-neutral-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Logo + payoff */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight">
            OutsideDept
          </span>
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">
            Full-Stack E-commerce Studio
          </span>
        </div>

        {/* Menu */}
        <nav className="hidden gap-6 text-sm text-neutral-300 md:flex">
          <a href="#work" className="hover:text-emerald-400 transition">
            Work
          </a>
          <a href="#services" className="hover:text-emerald-400 transition">
            Cosa facciamo
          </a>
          <a href="#insights" className="hover:text-emerald-400 transition">
            Insights
          </a>
          <a href="#about" className="hover:text-emerald-400 transition">
            About
          </a>
          <a
            href="#contatti"
            className="rounded-full border border-neutral-700 px-4 py-1.5 text-xs font-semibold hover:border-emerald-400 hover:text-emerald-400 transition"
          >
            Parliamo del tuo e-commerce
          </a>
        </nav>
      </div>
    </header>
  );
}
