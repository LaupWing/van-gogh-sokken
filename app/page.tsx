import Image from "next/image"

const collections = [
  { name: "De Sterrennacht", year: "1889", color: "#1a3a6b" },
  { name: "Amandelbloesem", year: "1890", color: "#4a7c8e" },
  { name: "Zonnebloemen", year: "1888", color: "#c4922a" },
  { name: "Zelfportret", year: "1889", color: "#6b3a1f" },
  { name: "Korenveld", year: "1890", color: "#4a6b2a" },
]

function OrnamentDivider({ label }: { label?: string }) {
  return (
    <div className="ornament-divider my-6 text-sm tracking-widest uppercase">
      {label
        ? <span className="px-4" style={{ fontFamily: "var(--font-serif)", color: "#c4922a" }}>✦ {label} ✦</span>
        : <span style={{ color: "#c4922a", fontSize: "1.1rem" }}>❧ ✦ ❧</span>
      }
    </div>
  )
}

function CornerOrnaments() {
  return (
    <>
      <div className="corner-ornament corner-tl" />
      <div className="corner-ornament corner-tr" />
      <div className="corner-ornament corner-bl" />
      <div className="corner-ornament corner-br" />
    </>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen relative z-[1]">

      {/* ─── NAV ─── */}
      <nav
        className="sticky top-0 z-50 parchment-dark border-b border-amber-900/50"
        style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.4)" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
              <circle cx="16" cy="16" r="14" stroke="#c4922a" strokeWidth="1.5" />
              <circle cx="16" cy="16" r="11" stroke="#c4922a" strokeWidth="0.5" />
              <path d="M8 16 Q16 8 24 16 Q16 24 8 16" fill="#c4922a" opacity="0.7" />
            </svg>
            <span
              className="text-xl font-bold tracking-wide"
              style={{ fontFamily: "var(--font-serif)", color: "#f4e4c1" }}
            >
              Van Gogh Sokken
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Collectie", "Over ons", "Certificaat", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm tracking-wider"
                style={{ fontFamily: "var(--font-serif)", color: "#e8d5a0", textDecoration: "none" }}
              >
                {item}
              </a>
            ))}
          </div>

          <button className="btn-vintage px-5 py-2 rounded text-sm font-semibold flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Winkelwagen
          </button>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #f8efd4 0%, #f0e0b0 30%, #e8d5a0 60%, #f4e4c1 100%)" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(44,26,14,0.25) 100%)" }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center w-full">

          {/* Text */}
          <div>
            <div
              className="inline-block px-4 py-1 mb-6 text-xs tracking-[0.3em] uppercase border border-amber-800/40"
              style={{ fontFamily: "var(--font-serif)", color: "#8b5e3c", background: "rgba(180,130,60,0.1)" }}
            >
              ✦ Limitée Editie ✦
            </div>

            <h1
              className="text-6xl md:text-7xl font-black leading-tight mb-2"
              style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
            >
              Van Gogh
              <br />
              <em className="not-italic" style={{ color: "#6b3a1f" }}>Sokken</em>
            </h1>

            <div className="ornament-divider my-5 w-64">
              <span style={{ color: "#c4922a", fontSize: "1.1rem" }}>❦</span>
            </div>

            <p
              className="text-xl leading-relaxed mb-2"
              style={{ fontFamily: "var(--font-body)", color: "#3d2010" }}
            >
              Een verzameling fijne sokken, geïnspireerd door de schilderijen van Vincent van Gogh.
            </p>
            <p
              className="text-lg leading-relaxed mb-8 italic"
              style={{ fontFamily: "var(--font-body)", color: "#6b3a1f" }}
            >
              Helder van kleur, levendig en warm, gelijk zijn werk.
            </p>

            <div className="flex flex-wrap gap-4 items-center mb-8">
              <button className="btn-vintage px-8 py-4 rounded text-base font-bold tracking-wide">
                Bestel Nu — €49,95
              </button>
              <a
                href="#collectie"
                className="text-sm tracking-wider underline underline-offset-4"
                style={{ color: "#6b3a1f", fontFamily: "var(--font-serif)" }}
              >
                Bekijk de collectie →
              </a>
            </div>

            <div className="flex gap-8">
              {[
                { num: "5", label: "Unieke ontwerpen" },
                { num: "Ltd.", label: "Gelimiteerde editie" },
                { num: "✦", label: "Certificaat inbegrepen" },
              ].map(({ num, label }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-black" style={{ fontFamily: "var(--font-serif)", color: "#c4922a" }}>
                    {num}
                  </div>
                  <div className="text-xs tracking-wide" style={{ color: "#8b5e3c" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Product image */}
          <div className="relative flex justify-center">
            <div
              className="relative ornate-border rounded-sm p-3"
              style={{ background: "rgba(248,239,212,0.6)" }}
            >
              <CornerOrnaments />
              <div
                className="relative overflow-hidden rounded-sm"
                style={{ width: "100%", maxWidth: 420, aspectRatio: "3/4", minHeight: 360 }}
              >
                <Image
                  src="/product-tin.jpeg"
                  alt="Van Gogh Sokken — Luxe tin"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 420px"
                  priority
                />
              </div>
            </div>

            <div className="wax-seal absolute -bottom-4 -right-4 z-10" style={{ transform: "rotate(15deg)" }}>
              <span
                className="text-[9px] font-bold tracking-tight text-center leading-tight"
                style={{ fontFamily: "var(--font-serif)", color: "#1a0e05" }}
              >
                LIMITED<br />EDITION
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <div className="ornament-divider w-48" />
          <div className="text-xs tracking-[0.4em] uppercase" style={{ fontFamily: "var(--font-serif)", color: "#8b5e3c" }}>
            Scroll
          </div>
          <div className="w-px h-8 bg-gradient-to-b from-amber-800/60 to-transparent" />
        </div>
      </section>

      {/* ─── COLLECTIE ─── */}
      <section id="collectie" className="py-24 relative" style={{ background: "#2c1a0e" }}>
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, #c4922a 0, #c4922a 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase mb-3" style={{ fontFamily: "var(--font-serif)", color: "#8b5e3c" }}>
              De
            </p>
            <h2 className="text-5xl font-black mb-4" style={{ fontFamily: "var(--font-serif)", color: "#f4e4c1" }}>
              Collectie
            </h2>
            <div className="ornament-divider mx-auto w-64 mt-4">
              <span style={{ color: "#c4922a" }}>❦</span>
            </div>
            <p className="mt-6 text-lg max-w-xl mx-auto leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "#d4b978" }}>
              Vijf meesterwerken van Vincent van Gogh, gedragen aan uw voeten.
              Elk ontwerp een kleine ode aan zijn kleur en karakter.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {collections.map((item, i) => (
              <div key={item.name} className="text-center cursor-pointer">
                <div
                  className="aspect-square rounded-full mb-3 mx-auto w-24 flex items-center justify-center"
                  style={{
                    background: `radial-gradient(circle at 40% 35%, ${item.color}88, ${item.color} 60%, #1a0e05)`,
                    border: "2px solid #c4922a",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,220,100,0.2)",
                  }}
                >
                  <span className="text-3xl font-black opacity-50 select-none" style={{ fontFamily: "var(--font-serif)", color: "#f4e4c1" }}>
                    {i + 1}
                  </span>
                </div>
                <div className="text-sm font-semibold mb-1 leading-tight" style={{ fontFamily: "var(--font-serif)", color: "#f4e4c1" }}>
                  {item.name}
                </div>
                <div className="text-xs italic" style={{ color: "#8b5e3c", fontFamily: "var(--font-body)" }}>
                  {item.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRODUCT DETAIL ─── */}
      <section id="product" className="py-24 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #f4e4c1 0%, #f0d8a0 50%, #f4e4c1 100%)" }}
        />

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <OrnamentDivider label="Het Product" />
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">

            {/* Images */}
            <div className="space-y-4">
              <div
                className="relative ornate-border rounded-sm overflow-hidden"
                style={{ background: "#f8efd4" }}
              >
                <CornerOrnaments />
                <div className="relative m-3" style={{ aspectRatio: "4/3", minHeight: 280 }}>
                  <Image
                    src="/product-tin-2.jpeg"
                    alt="Van Gogh Sokken blik geopend"
                    fill
                    className="object-cover rounded-sm"
                    sizes="(max-width: 768px) 90vw, 500px"
                  />
                </div>
              </div>

              <div className="relative ornate-border-thin rounded-sm overflow-hidden" style={{ background: "#f8efd4" }}>
                <div className="relative m-2" style={{ aspectRatio: "4/3", minHeight: 220 }}>
                  <Image
                    src="/product-tin.jpeg"
                    alt="Van Gogh Sokken blik"
                    fill
                    className="object-cover rounded-sm"
                    sizes="(max-width: 768px) 90vw, 500px"
                  />
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="pt-4">
              <div className="text-xs tracking-[0.35em] uppercase mb-3" style={{ fontFamily: "var(--font-serif)", color: "#8b5e3c" }}>
                Sokkenmaat Collectie ✦ Limited Edition
              </div>

              <h2 className="text-4xl font-black leading-tight mb-2" style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}>
                Van Gogh
                <br />
                <em style={{ color: "#6b3a1f" }}>Sokken</em>
              </h2>

              <div className="ornament-divider my-4 w-48" />

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-4xl font-black" style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}>
                  €49<span className="text-2xl">,95</span>
                </span>
                <span className="text-sm line-through opacity-50" style={{ color: "#8b5e3c" }}>€65,00</span>
                <span
                  className="text-xs px-2 py-1 rounded"
                  style={{ background: "#c4922a", color: "#f4e4c1", fontFamily: "var(--font-serif)" }}
                >
                  Beperkte voorraad
                </span>
              </div>

              <p className="text-base leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)", color: "#3d2010" }}>
                Een zorgvuldig samengestelde set van 5 paar sokken, geïnspireerd door iconische
                kunstwerken en vervaardigd met oog voor detail, kwaliteit en beleving.
              </p>

              <div
                className="border border-amber-800/20 rounded-sm p-5 mb-6 space-y-3"
                style={{ background: "rgba(244,228,193,0.5)" }}
              >
                {[
                  "5 paar hoogwaardige sokken",
                  "Verpakt in een luxe reliëf blik",
                  "Inclusief Certificaat van Echtheid",
                  "Van Gogh / Rembrandt / Jan Steen / Paulus Potter",
                  "Maat 36–45, één maat past allen",
                ].map((text) => (
                  <div key={text} className="flex gap-3 items-center">
                    <span style={{ color: "#c4922a", fontSize: "0.75rem" }}>✦</span>
                    <span className="text-sm" style={{ fontFamily: "var(--font-body)", color: "#2c1a0e" }}>{text}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <button className="btn-vintage w-full py-4 rounded text-base font-bold tracking-wide">
                  ✦ In Winkelwagen — €49,95 ✦
                </button>
                <button
                  className="w-full py-3 rounded text-sm font-semibold tracking-wide border"
                  style={{ fontFamily: "var(--font-serif)", color: "#6b3a1f", borderColor: "#8b5e3c", background: "transparent" }}
                >
                  Direct Bestellen
                </button>
              </div>

              <p className="text-xs mt-4 text-center italic" style={{ fontFamily: "var(--font-body)", color: "#8b5e3c" }}>
                Gratis verzending boven €50 ✦ Veilig betalen ✦ 30 dagen retourneren
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CERTIFICATE ─── */}
      <section id="certificaat" className="py-24 parchment-dark relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, #c4922a, transparent)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, #c4922a, transparent)" }}
        />

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.4em] uppercase mb-3" style={{ fontFamily: "var(--font-serif)", color: "#8b5e3c" }}>
              Inbegrepen bij elke set
            </p>
            <h2 className="text-4xl font-black" style={{ fontFamily: "var(--font-serif)", color: "#f4e4c1" }}>
              Certificaat van Echtheid
            </h2>
            <div className="ornament-divider mx-auto w-64 mt-4">
              <span style={{ color: "#c4922a" }}>❦</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div
                className="relative rounded-sm overflow-hidden ornate-border"
                style={{ background: "#f4e4c1" }}
              >
                <CornerOrnaments />
                <div className="relative m-3" style={{ aspectRatio: "3/4", minHeight: 400 }}>
                  <Image
                    src="/certificate.jpeg"
                    alt="Sokkenmaat Certificaat van Echtheid"
                    fill
                    className="object-cover rounded-sm"
                    sizes="(max-width: 768px) 90vw, 400px"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-xl leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "#d4b978" }}>
                Elke set wordt geleverd met een officieel <em>Certificaat van Echtheid</em>,
                gedrukt op hoogwaardig pergamentpapier met gouden sierkaders en een uniek editienummer.
              </p>

              {[
                { title: "Geserialiseerd", desc: "Elk exemplaar draagt een uniek nummer uit de gelimiteerde oplage." },
                { title: "Handtekening", desc: "Officieel ondertekend en gedateerd als bewijs van authenticiteit." },
                { title: "Luxe afwerking", desc: "Gedrukt op zwaar papier met reliëf zegel — cadeau-klaar." },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                    style={{ background: "#c4922a", color: "#1a0e05" }}
                  >
                    <span className="text-xs font-bold" style={{ fontFamily: "var(--font-serif)" }}>✦</span>
                  </div>
                  <div>
                    <div className="font-bold mb-1" style={{ fontFamily: "var(--font-serif)", color: "#f4e4c1" }}>{title}</div>
                    <div className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "#a67c52" }}>{desc}</div>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-4 pt-4">
                <div className="wax-seal flex-shrink-0" style={{ width: 80, height: 80 }}>
                  <span className="text-[8px] font-bold text-center leading-tight" style={{ fontFamily: "var(--font-serif)", color: "#1a0e05" }}>
                    SOKKENMAAT<br />Collectie
                  </span>
                </div>
                <p className="text-sm italic" style={{ fontFamily: "var(--font-body)", color: "#8b5e3c" }}>
                  Draagbare kunst.<br />Het perfecte cadeau.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 relative overflow-hidden" style={{ background: "#f0d8a0" }}>
        <div className="relative max-w-2xl mx-auto px-6 text-center">
          <div className="ornate-border rounded-sm p-10 parchment-card">
            <CornerOrnaments />
            <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ fontFamily: "var(--font-serif)", color: "#8b5e3c" }}>
              ✦ Het perfecte cadeau ✦
            </p>
            <h2 className="text-4xl font-black leading-tight mb-4" style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}>
              Geef kunst als cadeau
            </h2>
            <OrnamentDivider />
            <p className="text-base leading-relaxed mb-8" style={{ fontFamily: "var(--font-body)", color: "#3d2010" }}>
              Voor de kunstliefhebber, de stijlvolle mens, of simpelweg iemand die iets bijzonders verdient.
              Geleverd in luxe verpakking, inclusief certificaat — klaar om te geven.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-vintage px-10 py-4 rounded text-base font-bold tracking-wide">
                Bestel Nu — €49,95
              </button>
              <button
                className="px-8 py-4 rounded text-sm font-semibold border tracking-wide"
                style={{ fontFamily: "var(--font-serif)", color: "#6b3a1f", borderColor: "#8b5e3c", background: "transparent" }}
              >
                Meer info
              </button>
            </div>
            <p className="text-xs mt-6 italic" style={{ fontFamily: "var(--font-body)", color: "#8b5e3c" }}>
              Gratis verzending ✦ Luxe cadeauverpakking ✦ Veilig betalen
            </p>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="parchment-dark py-12 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, #c4922a, transparent)" }}
        />
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-black mb-3" style={{ fontFamily: "var(--font-serif)", color: "#f4e4c1" }}>
                Van Gogh Sokken
              </h3>
              <p className="text-sm leading-relaxed italic" style={{ fontFamily: "var(--font-body)", color: "#8b5e3c" }}>
                Draagbare kunst.<br />Het perfecte cadeau.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold tracking-widest uppercase mb-4" style={{ fontFamily: "var(--font-serif)", color: "#c4922a" }}>
                Navigatie
              </h4>
              <ul className="space-y-2">
                {["Collectie", "Over ons", "Certificaat", "Winkelwagen", "Contact"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm" style={{ fontFamily: "var(--font-body)", color: "#a67c52", textDecoration: "none" }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold tracking-widest uppercase mb-4" style={{ fontFamily: "var(--font-serif)", color: "#c4922a" }}>
                Klantenservice
              </h4>
              <ul className="space-y-2">
                {["Verzending & retour", "Veelgestelde vragen", "Privacy beleid", "Algemene voorwaarden"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm" style={{ fontFamily: "var(--font-body)", color: "#a67c52", textDecoration: "none" }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderColor: "#3d2010" }}
          >
            <p className="text-xs" style={{ fontFamily: "var(--font-body)", color: "#6b3a1f" }}>
              © 2024 Van Gogh Sokken — Alle rechten voorbehouden
            </p>
            <div className="flex gap-3">
              {["iDEAL", "Visa", "Mastercard", "PayPal"].map((m) => (
                <span key={m} className="text-xs px-2 py-1 border rounded"
                  style={{ fontFamily: "var(--font-serif)", color: "#8b5e3c", borderColor: "#3d2010" }}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
