import Image from "next/image"
import CollectionPicker from "./components/CollectionPicker"

export default function Home() {
  return (
    <div className="min-h-screen relative z-[1]">

      {/* ─── NAV ─── */}
      <nav
        className="sticky top-0 z-50"
        style={{
          background: "rgba(236, 234, 228, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(201, 168, 76, 0.25)",
          boxShadow: "0 1px 12px rgba(44,26,14,0.08)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #8a6018)",
                boxShadow: "0 2px 8px rgba(44,26,14,0.2)",
              }}
            >
              <span className="text-sm" style={{ color: "#fff8e8" }}>✦</span>
            </div>
            <span
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
            >
              Sokkenmaat
            </span>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Collectie", "Over ons", "Certificaat", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm tracking-wide"
                style={{
                  fontFamily: "var(--font-serif)",
                  color: "#6b5a4a",
                  textDecoration: "none",
                }}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Cart */}
          <button className="btn-gold px-5 py-2 text-sm font-semibold flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>Winkelwagen</span>
          </button>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #f5f0e8 0%, #eceae4 50%, #e4e0d8 100%)" }}
      >
        {/* Subtle corner ornaments */}
        <div
          className="absolute top-0 left-0 w-64 h-64 pointer-events-none opacity-20"
          style={{
            background: "radial-gradient(circle at 0% 0%, #c9a84c, transparent 70%)",
          }}
        />
        <div
          className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-20"
          style={{
            background: "radial-gradient(circle at 100% 0%, #c9a84c, transparent 70%)",
          }}
        />

        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs tracking-[0.3em] uppercase rounded-full"
              style={{
                fontFamily: "var(--font-serif)",
                color: "#8a6018",
                background: "rgba(201,168,76,0.12)",
                border: "1px solid rgba(201,168,76,0.35)",
              }}
            >
              ✦ Limitée Editie ✦
            </div>

            <h1
              className="font-black leading-[1.05] mb-6"
              style={{
                fontFamily: "var(--font-serif)",
                color: "#2c1a0e",
                fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
              }}
            >
              Draagbare
              <br />
              <em style={{ color: "#8a6018", fontStyle: "normal" }}>Kunst</em>
            </h1>

            <div className="gold-divider mb-6 w-48" />

            <p
              className="text-xl leading-relaxed mb-3"
              style={{ fontFamily: "var(--font-body)", color: "#3d2010" }}
            >
              Een verzameling fijne sokken, geïnspireerd door de meesterwerken
              van de grote Nederlandse schilders.
            </p>
            <p
              className="text-base leading-relaxed mb-10 italic"
              style={{ fontFamily: "var(--font-body)", color: "#8b7a6a" }}
            >
              — Van Gogh · Rembrandt · Jan Steen · Paulus Potter
            </p>

            <div className="flex flex-wrap gap-4 items-center mb-10">
              <button className="btn-gold px-10 py-4 text-base font-bold">
                Bestel Nu — €49,95
              </button>
              <a
                href="#collectie"
                className="text-sm tracking-wide underline-offset-4"
                style={{ color: "#8a6018", fontFamily: "var(--font-serif)", textDecoration: "underline" }}
              >
                Bekijk collectie →
              </a>
            </div>

            {/* Trust bar */}
            <div
              className="flex gap-6 pt-8"
              style={{ borderTop: "1px solid rgba(201,168,76,0.2)" }}
            >
              {[
                { n: "5", label: "Unieke ontwerpen" },
                { n: "Ltd.", label: "Gelimiteerde editie" },
                { n: "✦", label: "Certificaat inbegrepen" },
              ].map(({ n, label }) => (
                <div key={label}>
                  <div
                    className="text-xl font-black"
                    style={{ fontFamily: "var(--font-serif)", color: "#c9a84c" }}
                  >
                    {n}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "#8b7a6a" }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product image */}
          <div className="relative flex justify-center">
            {/* Gold frame */}
            <div
              className="relative"
              style={{
                padding: 12,
                background: "linear-gradient(145deg, #d4b96a 0%, #9b6e10 50%, #c9a84c 100%)",
                boxShadow: "0 0 0 1px #9b6e10, 0 24px 80px rgba(44,26,14,0.25), 0 8px 24px rgba(44,26,14,0.15)",
                borderRadius: 2,
              }}
            >
              <div
                className="relative overflow-hidden"
                style={{ width: 380, maxWidth: "100%", aspectRatio: "3/4", background: "#1a0e05" }}
              >
                <Image
                  src="/product-tin.jpeg"
                  alt="Van Gogh Sokken — Luxe blik"
                  fill
                  className="object-cover"
                  sizes="380px"
                  priority
                />
              </div>
            </div>

            {/* Floating price badge */}
            <div
              className="absolute -bottom-5 -left-5 text-center px-5 py-3 rounded-sm"
              style={{
                background: "#f5f0e6",
                border: "1px solid #ddd8cc",
                boxShadow: "0 4px 16px rgba(44,26,14,0.12)",
              }}
            >
              <div
                className="text-2xl font-black"
                style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
              >
                €49<span className="text-lg">,95</span>
              </div>
              <div
                className="text-xs"
                style={{ fontFamily: "var(--font-serif)", color: "#8a6018" }}
              >
                incl. certificaat
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center pb-8 opacity-50">
          <div className="flex flex-col items-center gap-1">
            <div className="gold-divider w-12" />
            <div
              className="text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-serif)", color: "#8b7a6a" }}
            >
              scroll
            </div>
            <div className="w-px h-6" style={{ background: "linear-gradient(to bottom, #c9a84c, transparent)" }} />
          </div>
        </div>
      </section>

      {/* ─── COLLECTION PICKER (interactive) ─── */}
      <div id="collectie">
        <CollectionPicker />
      </div>

      {/* ─── PRODUCT DETAIL ─── */}
      <section
        id="product"
        className="py-24"
        style={{ background: "linear-gradient(180deg, #eceae4 0%, #e4e0d8 100%)" }}
      >
        <div className="max-w-5xl mx-auto px-6">

          <div className="text-center mb-12">
            <div className="ornament-line w-56 mx-auto mb-6">
              <span className="text-sm px-3" style={{ fontFamily: "var(--font-serif)", color: "#c9a84c" }}>
                Het Product
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">

            {/* Images */}
            <div className="space-y-4">
              <div
                style={{
                  padding: 10,
                  background: "linear-gradient(145deg, #d4b96a 0%, #9b6e10 50%, #c9a84c 100%)",
                  boxShadow: "0 0 0 1px #9b6e10, 0 12px 40px rgba(44,26,14,0.2)",
                  borderRadius: 2,
                }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "4/3", minHeight: 280, background: "#1a0e05" }}
                >
                  <Image
                    src="/product-tin-2.jpeg"
                    alt="Van Gogh Sokken — geopend blik"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 90vw, 480px"
                  />
                </div>
              </div>

              <div
                className="grid grid-cols-2 gap-3"
              >
                {["/product-tin.jpeg", "/product-detail.jpeg"].map((src, i) => (
                  <div
                    key={src}
                    style={{
                      padding: 6,
                      background: "linear-gradient(145deg, #d4b96a 0%, #9b6e10 50%, #c9a84c 100%)",
                      boxShadow: "0 0 0 1px #9b6e10, 0 4px 16px rgba(44,26,14,0.15)",
                      borderRadius: 2,
                    }}
                  >
                    <div
                      className="relative overflow-hidden"
                      style={{ aspectRatio: "1", background: "#1a0e05" }}
                    >
                      <Image
                        src={src}
                        alt={`Product afbeelding ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <p
                className="text-xs tracking-[0.35em] uppercase mb-3"
                style={{ fontFamily: "var(--font-serif)", color: "#8a6018" }}
              >
                Sokkenmaat Collectie ✦ Limited Edition
              </p>

              <h2
                className="text-4xl font-black leading-tight mb-4"
                style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
              >
                Van Gogh
                <br />
                <span style={{ color: "#8a6018" }}>Sokken</span>
              </h2>

              <div className="gold-divider w-48 mb-6" />

              <div className="flex items-baseline gap-4 mb-6">
                <span
                  className="text-4xl font-black"
                  style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
                >
                  €49<span className="text-2xl">,95</span>
                </span>
                <span
                  className="text-sm line-through opacity-40"
                  style={{ color: "#6b5a4a" }}
                >
                  €65,00
                </span>
                <span
                  className="text-xs px-3 py-1 rounded-full font-semibold"
                  style={{
                    fontFamily: "var(--font-serif)",
                    background: "rgba(201,168,76,0.15)",
                    color: "#8a6018",
                    border: "1px solid rgba(201,168,76,0.4)",
                  }}
                >
                  Beperkte voorraad
                </span>
              </div>

              <p
                className="text-base leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-body)", color: "#3d2010" }}
              >
                Een zorgvuldig samengestelde set van 5 paar sokken, geïnspireerd
                door iconische meesterwerken en vervaardigd met oog voor detail,
                kwaliteit en beleving.
              </p>

              {/* Features */}
              <div
                className="rounded-sm p-5 mb-6 space-y-3"
                style={{
                  background: "rgba(245,240,230,0.7)",
                  border: "1px solid rgba(201,168,76,0.2)",
                }}
              >
                {[
                  "5 paar hoogwaardige sokken",
                  "Verpakt in een luxe reliëf blik",
                  "Inclusief Certificaat van Echtheid",
                  "Van Gogh / Rembrandt / Jan Steen / Paulus Potter",
                  "Maat 36–45, één maat past allen",
                ].map((text) => (
                  <div key={text} className="flex gap-3 items-center">
                    <span style={{ color: "#c9a84c", fontSize: "0.7rem" }}>✦</span>
                    <span
                      className="text-sm"
                      style={{ fontFamily: "var(--font-body)", color: "#2c1a0e" }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <button className="btn-gold w-full py-4 text-base font-bold">
                  ✦ In Winkelwagen — €49,95 ✦
                </button>
                <button className="btn-outline w-full py-3 text-sm font-semibold">
                  Direct Bestellen
                </button>
              </div>

              <p
                className="text-xs mt-4 text-center"
                style={{ fontFamily: "var(--font-body)", color: "#8b7a6a" }}
              >
                Gratis verzending boven €50 ✦ Veilig betalen ✦ 30 dagen retourneren
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CERTIFICATE ─── */}
      <section
        id="certificaat"
        className="py-24"
        style={{ background: "#2c1a0e" }}
      >
        <div
          className="absolute inset-x-0"
          style={{ height: 1, background: "linear-gradient(to right, transparent, #c9a84c, transparent)" }}
        />

        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p
              className="text-xs tracking-[0.4em] uppercase mb-3"
              style={{ fontFamily: "var(--font-serif)", color: "#8b7a6a" }}
            >
              Inbegrepen bij elke set
            </p>
            <h2
              className="text-4xl font-black"
              style={{ fontFamily: "var(--font-serif)", color: "#f5f0e8" }}
            >
              Certificaat van Echtheid
            </h2>
            <div className="ornament-line w-64 mx-auto mt-5">
              <span className="text-sm" style={{ color: "#c9a84c" }}>❦</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Certificate image */}
            <div className="flex justify-center">
              <div
                style={{
                  padding: 12,
                  background: "linear-gradient(145deg, #d4b96a 0%, #9b6e10 50%, #c9a84c 100%)",
                  boxShadow: "0 0 0 1px #9b6e10, 0 24px 60px rgba(0,0,0,0.4), 0 0 40px rgba(201,168,76,0.2)",
                  borderRadius: 2,
                  maxWidth: 340,
                  width: "100%",
                }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "3/4", minHeight: 380, background: "#f5f0e8" }}
                >
                  <Image
                    src="/certificate.jpeg"
                    alt="Sokkenmaat Certificaat van Echtheid"
                    fill
                    className="object-cover"
                    sizes="340px"
                  />
                </div>
              </div>
            </div>

            {/* Certificate info */}
            <div className="space-y-7">
              <p
                className="text-xl leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "#d4b978" }}
              >
                Elke set wordt geleverd met een officieel{" "}
                <em>Certificaat van Echtheid</em>, gedrukt op hoogwaardig
                pergamentpapier met gouden sierkaders en een uniek editienummer.
              </p>

              {[
                { title: "Geserialiseerd", desc: "Elk exemplaar draagt een uniek nummer uit de gelimiteerde oplage." },
                { title: "Handtekening", desc: "Officieel ondertekend en gedateerd als bewijs van authenticiteit." },
                { title: "Luxe afwerking", desc: "Gedrukt op zwaar papier met reliëf zegel — cadeau-klaar." },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                    style={{ background: "rgba(201,168,76,0.15)", border: "1px solid #c9a84c" }}
                  >
                    <span style={{ color: "#c9a84c", fontSize: "0.7rem" }}>✦</span>
                  </div>
                  <div>
                    <div
                      className="font-bold mb-1"
                      style={{ fontFamily: "var(--font-serif)", color: "#f5f0e8" }}
                    >
                      {title}
                    </div>
                    <div
                      className="text-sm leading-relaxed"
                      style={{ fontFamily: "var(--font-body)", color: "#8b7a6a" }}
                    >
                      {desc}
                    </div>
                  </div>
                </div>
              ))}

              <button className="btn-gold px-8 py-3 text-sm font-semibold">
                Bestel met certificaat — €49,95
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── GIFT CTA ─── */}
      <section
        className="py-20"
        style={{ background: "linear-gradient(160deg, #f5f0e8 0%, #eceae4 100%)" }}
      >
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "var(--font-serif)", color: "#8a6018" }}
          >
            ✦ Het perfecte cadeau ✦
          </p>
          <h2
            className="text-4xl font-black leading-tight mb-4"
            style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
          >
            Geef kunst als cadeau
          </h2>

          <div className="ornament-line w-56 mx-auto mb-6">
            <span className="text-sm" style={{ color: "#c9a84c" }}>❦</span>
          </div>

          <p
            className="text-base leading-relaxed mb-10"
            style={{ fontFamily: "var(--font-body)", color: "#3d2010" }}
          >
            Voor de kunstliefhebber, de stijlvolle mens, of simpelweg iemand
            die iets bijzonders verdient. Geleverd in luxe verpakking,
            inclusief certificaat — klaar om te geven.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-gold px-12 py-4 text-base font-bold">
              Bestel Nu — €49,95
            </button>
            <button className="btn-outline px-8 py-4 text-sm font-semibold">
              Meer informatie
            </button>
          </div>

          <p
            className="text-xs mt-6"
            style={{ fontFamily: "var(--font-body)", color: "#8b7a6a" }}
          >
            Gratis verzending ✦ Luxe cadeauverpakking ✦ Veilig betalen
          </p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "#1a0e05" }}>
        <div
          style={{ height: 1, background: "linear-gradient(to right, transparent, #c9a84c, transparent)" }}
        />
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #c9a84c, #8a6018)" }}
                >
                  <span className="text-xs" style={{ color: "#fff8e8" }}>✦</span>
                </div>
                <span
                  className="text-base font-black"
                  style={{ fontFamily: "var(--font-serif)", color: "#f5f0e8" }}
                >
                  Sokkenmaat
                </span>
              </div>
              <p
                className="text-sm italic"
                style={{ fontFamily: "var(--font-body)", color: "#6b5a4a" }}
              >
                Draagbare kunst.<br />Het perfecte cadeau.
              </p>
            </div>

            <div>
              <h4
                className="text-xs font-bold tracking-widest uppercase mb-4"
                style={{ fontFamily: "var(--font-serif)", color: "#c9a84c" }}
              >
                Navigatie
              </h4>
              <ul className="space-y-2">
                {["Collectie", "Over ons", "Certificaat", "Winkelwagen", "Contact"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm"
                      style={{ fontFamily: "var(--font-body)", color: "#6b5a4a", textDecoration: "none" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="text-xs font-bold tracking-widest uppercase mb-4"
                style={{ fontFamily: "var(--font-serif)", color: "#c9a84c" }}
              >
                Klantenservice
              </h4>
              <ul className="space-y-2">
                {["Verzending & retour", "Veelgestelde vragen", "Privacy beleid", "Algemene voorwaarden"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm"
                      style={{ fontFamily: "var(--font-body)", color: "#6b5a4a", textDecoration: "none" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderTop: "1px solid #2c1a0e" }}
          >
            <p
              className="text-xs"
              style={{ fontFamily: "var(--font-body)", color: "#3d2010" }}
            >
              © 2024 Sokkenmaat — Alle rechten voorbehouden
            </p>
            <div className="flex gap-3">
              {["iDEAL", "Visa", "Mastercard", "PayPal"].map((m) => (
                <span
                  key={m}
                  className="text-xs px-2 py-1 rounded"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "#6b5a4a",
                    border: "1px solid #2c1a0e",
                  }}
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
