export default function BarfrostMetalFestSite() {
  const bands = [
    {
      day: "Fredag",
      lineup: [
        { time: "18:00", name: "Funeral Rite", country: "Norge" },
        { time: "19:30", name: "Ashen Throne", country: "Sverige" },
        { time: "21:00", name: "Wolves of the Fjord", country: "Danmark" },
        { time: "22:30", name: "Catacomb Temple", country: "Tyskland" },
      ],
    },
    {
      day: "Lørdag",
      lineup: [
        { time: "17:30", name: "Cold Chapel", country: "Norge" },
        { time: "19:00", name: "Void Sermon", country: "Finland" },
        { time: "20:30", name: "Iron Gallows", country: "Storbritannia" },
        { time: "22:00", name: "Barrow King", country: "Polen" },
      ],
    },
  ];

  const ticketTypes = [
    {
      name: "Festivalpass",
      price: "1 290 kr",
      text: "Tilgang til begge festivaldager. Begrenset kapasitet.",
    },
    {
      name: "Dagspass fredag",
      price: "790 kr",
      text: "For deg som vil ha full dose mørke første kveld.",
    },
    {
      name: "Dagspass lørdag",
      price: "790 kr",
      text: "Enkeltbillett for lørdagsprogrammet.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-black">
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_35%)]" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
          <div className="text-sm uppercase tracking-[0.35em] text-zinc-300">Barfrost Metal Fest</div>
          <nav className="hidden gap-8 text-sm text-zinc-400 md:flex">
            <a href="#festival" className="transition hover:text-white">Festivalen</a>
            <a href="#billetter" className="transition hover:text-white">Billetter</a>
            <a href="#program" className="transition hover:text-white">Program</a>
          </nav>
        </header>

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-24">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="inline-flex rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-zinc-300">
                Black metal • Death metal • Porsgrunn
              </div>
              <h1 className="mt-8 max-w-4xl text-5xl font-semibold uppercase tracking-[0.08em] text-white md:text-7xl lg:text-8xl">
                Barfrost Metal Fest
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-300">
                En kompakt og kompromissløs metalfestival med fokus på black og death metal. To intense kvelder, sterk kuratering og en mørk, direkte festivalopplevelse uten unødvendig støy.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#billetter" className="rounded-none border border-white bg-white px-7 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-zinc-200">
                  Kjøp billetter
                </a>
                <a href="#program" className="rounded-none border border-white/20 px-7 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-black">
                  Se program
                </a>
              </div>
            </div>

            <div className="border border-white/15 bg-zinc-950 p-8">
              <div className="border-b border-white/10 pb-5 text-xs uppercase tracking-[0.28em] text-zinc-400">Neste utgave</div>
              <div className="mt-6 space-y-6">
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Sted</div>
                  <div className="mt-2 text-2xl font-medium uppercase tracking-[0.08em]">Porsgrunn</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Tidspunkt</div>
                  <div className="mt-2 text-2xl font-medium uppercase tracking-[0.08em]">Februar / mars 2027</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">Format</div>
                  <div className="mt-2 text-base leading-7 text-zinc-300">To dager. Begrenset kapasitet. Kuratert line-up med internasjonale og norske band.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="festival" className="border-b border-white/10 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Om festivalen</p>
              <h2 className="mt-4 text-3xl font-semibold uppercase tracking-[0.08em] md:text-5xl">
                Mørk, tett og kompromissløs.
              </h2>
            </div>
            <div className="space-y-6 text-base leading-8 text-zinc-300">
              <p>
                Barfrost Metal Fest er bygget for publikum som vil oppleve black- og death metal i en mer konsentrert og intens ramme. Færre distraksjoner. Bedre lyd. Tydelig profil.
              </p>
              <p>
                Festivalen samler utvalgte norske og internasjonale navn i et format som prioriterer nærhet, atmosfære og en sterk helhetsopplevelse fra første band til siste avslutning.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-3">
            {[
              ["Profil", "Black metal og death metal med tydelig kuratering"],
              ["Format", "To kvelder med begrenset kapasitet og høy intensitet"],
              ["Opplevelse", "Minimalistisk uttrykk, mørk identitet og hard kontrast"],
            ].map(([title, text]) => (
              <div key={title} className="bg-black p-8">
                <div className="text-xs uppercase tracking-[0.28em] text-zinc-500">{title}</div>
                <div className="mt-4 text-lg uppercase tracking-[0.06em] text-white">{title}</div>
                <p className="mt-4 text-sm leading-7 text-zinc-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <a id="billetter" href="#ticket-page" className="group border border-white/15 bg-zinc-950 p-8 transition hover:border-white hover:bg-white hover:text-black">
              <div className="text-xs uppercase tracking-[0.3em] text-zinc-500 group-hover:text-black/70">Underside 01</div>
              <h3 className="mt-4 text-3xl font-semibold uppercase tracking-[0.08em]">Billettbestilling</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-300 group-hover:text-black/80">
                Gå til billettsiden for å se billetttyper, priser og kjøpsknapp.
              </p>
            </a>

            <a id="program" href="#program-page" className="group border border-white/15 bg-zinc-950 p-8 transition hover:border-white hover:bg-white hover:text-black">
              <div className="text-xs uppercase tracking-[0.3em] text-zinc-500 group-hover:text-black/70">Underside 02</div>
              <h3 className="mt-4 text-3xl font-semibold uppercase tracking-[0.08em]">Program / bandoversikt</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-300 group-hover:text-black/80">
                Gå til programsiden for line-up, spilletider og oversikt over festivaldagene.
              </p>
            </a>
          </div>
        </div>
      </section>

      <section id="ticket-page" className="border-y border-white/10 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="flex flex-col gap-5 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Underside</p>
              <h2 className="mt-4 text-4xl font-semibold uppercase tracking-[0.08em] md:text-6xl">Billettbestilling</h2>
            </div>
            <a href="#top" className="text-sm uppercase tracking-[0.25em] text-zinc-400 transition hover:text-white">Til toppen</a>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-3">
            {ticketTypes.map((ticket) => (
              <div key={ticket.name} className="bg-black p-8">
                <div className="text-xs uppercase tracking-[0.28em] text-zinc-500">Billett</div>
                <h3 className="mt-4 text-2xl font-medium uppercase tracking-[0.08em] text-white">{ticket.name}</h3>
                <div className="mt-6 text-4xl font-semibold text-white">{ticket.price}</div>
                <p className="mt-4 text-sm leading-7 text-zinc-300">{ticket.text}</p>
                <button className="mt-8 w-full rounded-none border border-white bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200">
                  Bestill
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="program-page" className="bg-black">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="flex flex-col gap-5 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Underside</p>
              <h2 className="mt-4 text-4xl font-semibold uppercase tracking-[0.08em] md:text-6xl">Program / bandoversikt</h2>
            </div>
            <a href="#top" className="text-sm uppercase tracking-[0.25em] text-zinc-400 transition hover:text-white">Til toppen</a>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {bands.map((day) => (
              <div key={day.day} className="border border-white/10 bg-zinc-950">
                <div className="border-b border-white/10 px-8 py-6">
                  <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">Festivaldag</div>
                  <h3 className="mt-3 text-3xl font-semibold uppercase tracking-[0.08em] text-white">{day.day}</h3>
                </div>
                <div className="divide-y divide-white/10">
                  {day.lineup.map((band) => (
                    <div key={band.time + band.name} className="grid grid-cols-[88px_1fr_auto] gap-4 px-8 py-5">
                      <div className="text-sm font-medium text-zinc-400">{band.time}</div>
                      <div className="text-base uppercase tracking-[0.05em] text-white">{band.name}</div>
                      <div className="text-sm uppercase tracking-[0.15em] text-zinc-500">{band.country}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-zinc-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-zinc-500 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="uppercase tracking-[0.25em]">Barfrost Metal Fest</div>
          <div>Porsgrunn • Februar / mars 2027</div>
        </div>
      </footer>
    </div>
  );
}
