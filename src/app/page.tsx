export default function HomePage() {
  return (
    <main className="bg-neutral-950">
      {/* HERO */}
      <section className="mx-auto flex min-h-[80vh] max-w-5xl flex-col justify-center px-6 py-16">
        {/* Eyebrow */}
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
          Full-Stack E-commerce Studio
        </p>

        {/* H1 */}
        <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          Non siamo una web agency.
          <br />
          Siamo il tuo reparto e-commerce esterno.
        </h1>

        {/* Sottotitolo */}
        <p className="mt-6 max-w-2xl text-base text-neutral-300 sm:text-lg">
          Non facciamo siti. Costruiamo macchine da vendita e le gestiamo per te
          ogni giorno. OutsideDept è il tuo Full-Stack E-commerce Studio:
          strategia, tecnologia, marketing e operations in un unico team che
          vive di KPI, margini e carrelli chiusi. Non vendiamo ore o campagne
          “creative”: prendiamo in mano il tuo e-commerce e lo facciamo crescere,
          ogni giorno.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#contatti"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-neutral-950 bg-emerald-400 hover:bg-emerald-300 transition"
          >
            Parliamo del tuo e-commerce
          </a>
          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-neutral-100 border border-neutral-700 hover:border-neutral-500 hover:bg-neutral-900 transition"
          >
            Guarda come lavoriamo
          </a>
        </div>

        {/* Micro-copy sotto le CTA */}
        <p className="mt-4 text-sm text-neutral-500">
          Operiamo come il tuo reparto interno: niente burocrazia, solo risultati.
        </p>
      </section>

      {/* Placeholder sezioni (li riempiremo dopo) */}
      <section id="work" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-xl font-semibold tracking-tight">Work</h2>
        <p className="mt-3 text-sm text-neutral-400">
          Qui andranno i case study principali di OutsideDept.
        </p>
      </section>

      <section id="services" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-xl font-semibold tracking-tight">Cosa facciamo</h2>
        <p className="mt-3 text-sm text-neutral-400">
          Qui racconteremo i servizi: strategia, tecnologia, marketing e operations.
        </p>
      </section>

      <section id="insights" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-xl font-semibold tracking-tight">Insights</h2>
        <p className="mt-3 text-sm text-neutral-400">
          Qui agganceremo articoli, guide e contenuti educativi.
        </p>
      </section>

      <section id="about" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-xl font-semibold tracking-tight">About</h2>
        <p className="mt-3 text-sm text-neutral-400">
          Qui parleremo del metodo, dei valori e di come lavoriamo.
        </p>
      </section>

      <section id="contatti" className="mx-auto max-w-5xl px-6 py-20 border-t border-neutral-900">
        <h2 className="text-xl font-semibold tracking-tight">Parliamo del tuo e-commerce</h2>
        <p className="mt-3 text-sm text-neutral-400">
          Qui inseriremo una CTA più strutturata (form o link al tool di prenotazione).
        </p>
      </section>
    </main>
  );
}
