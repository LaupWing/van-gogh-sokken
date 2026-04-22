"use client"

import { useState } from "react"
import Image from "next/image"

const artists = [
  {
    id: "van-gogh",
    name: "Van Gogh",
    subtitle: "De Sterrennacht · 1889",
    sockImage: "/product-tin.jpeg",
    painting: (
      <svg viewBox="0 0 200 150" className="w-full h-full">
        <defs>
          <radialGradient id="moon" cx="70%" cy="20%" r="15%">
            <stop offset="0%" stopColor="#ffe87a" />
            <stop offset="100%" stopColor="#f0d040" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="150" fill="#0d1f4a" />
        <rect y="100" width="200" height="50" fill="#1a2e0a" />
        {/* Swirling sky */}
        <ellipse cx="100" cy="40" rx="80" ry="25" fill="none" stroke="#1a4a9a" strokeWidth="8" opacity="0.6" />
        <ellipse cx="120" cy="55" rx="70" ry="20" fill="none" stroke="#2a5aaa" strokeWidth="6" opacity="0.5" />
        <ellipse cx="80" cy="70" rx="90" ry="22" fill="none" stroke="#1a3a8a" strokeWidth="7" opacity="0.5" />
        {/* Stars */}
        <circle cx="140" cy="20" r="4" fill="#ffe87a" opacity="0.9" />
        <circle cx="40" cy="15" r="3" fill="#ffe87a" opacity="0.7" />
        <circle cx="170" cy="45" r="3" fill="#ffe87a" opacity="0.8" />
        <circle cx="30" cy="50" r="2" fill="#ffe87a" opacity="0.6" />
        <circle cx="160" cy="70" r="2" fill="#fff0a0" opacity="0.5" />
        {/* Moon glow */}
        <circle cx="140" cy="25" r="18" fill="url(#moon)" opacity="0.8" />
        <circle cx="140" cy="25" r="10" fill="#ffe87a" opacity="0.9" />
        {/* Cypress tree */}
        <path d="M50 150 Q55 80 60 20 Q65 80 70 150" fill="#0a1a0a" />
        {/* Village */}
        <rect x="80" y="110" width="12" height="10" fill="#1a2a0a" />
        <rect x="100" y="108" width="10" height="12" fill="#1a2a0a" />
        <rect x="120" y="112" width="14" height="8" fill="#1a2a0a" />
        {/* Church spire */}
        <rect x="155" y="95" width="6" height="20" fill="#1a2a0a" />
        <polygon points="155,95 161,95 158,85" fill="#1a2a0a" />
      </svg>
    ),
  },
  {
    id: "rembrandt",
    name: "Rembrandt",
    subtitle: "Zelfportret · 1659",
    sockImage: "/product-tin-2.jpeg",
    painting: (
      <svg viewBox="0 0 200 150" className="w-full h-full">
        <defs>
          <radialGradient id="rlight" cx="35%" cy="35%" r="40%">
            <stop offset="0%" stopColor="#d4a060" />
            <stop offset="60%" stopColor="#8b5a20" />
            <stop offset="100%" stopColor="#1a0800" />
          </radialGradient>
        </defs>
        <rect width="200" height="150" fill="url(#rlight)" />
        {/* Dark background edges */}
        <rect width="200" height="150" fill="#0a0500" opacity="0.5" />
        {/* Face oval */}
        <ellipse cx="100" cy="65" rx="38" ry="46" fill="#c4884a" />
        <ellipse cx="100" cy="60" rx="32" ry="38" fill="#d49858" />
        {/* Eyes */}
        <ellipse cx="88" cy="60" rx="5" ry="4" fill="#2a1a0a" />
        <ellipse cx="112" cy="60" rx="5" ry="4" fill="#2a1a0a" />
        {/* Beret */}
        <ellipse cx="100" cy="30" rx="42" ry="22" fill="#1a1208" />
        <ellipse cx="100" cy="28" rx="38" ry="16" fill="#2a2010" />
        {/* Collar */}
        <path d="M62 110 Q100 120 138 110 L130 150 L70 150 Z" fill="#ddd0b0" opacity="0.8" />
        {/* Coat */}
        <path d="M62 110 L50 150 L150 150 L138 110" fill="#1a1208" opacity="0.9" />
      </svg>
    ),
  },
  {
    id: "jan-steen",
    name: "Jan Steen",
    subtitle: "Het vrolijke gezelschap · 1668",
    sockImage: "/product-tin.jpeg",
    painting: (
      <svg viewBox="0 0 200 150" className="w-full h-full">
        <defs>
          <radialGradient id="jlight" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#e8c870" />
            <stop offset="70%" stopColor="#a06820" />
            <stop offset="100%" stopColor="#3a1a08" />
          </radialGradient>
        </defs>
        <rect width="200" height="150" fill="#4a2a0a" />
        <rect width="200" height="150" fill="url(#jlight)" opacity="0.7" />
        {/* Table */}
        <rect x="20" y="95" width="160" height="10" fill="#6b3a10" />
        <rect x="30" y="105" width="140" height="45" fill="#5a3008" />
        {/* Tablecloth */}
        <rect x="20" y="90" width="160" height="15" fill="#d4a858" opacity="0.6" />
        {/* Figures (simplified) */}
        <ellipse cx="50" cy="80" rx="20" ry="30" fill="#c49040" opacity="0.8" />
        <circle cx="50" cy="52" r="14" fill="#d4a868" />
        <ellipse cx="100" cy="78" rx="22" ry="32" fill="#8a4818" opacity="0.8" />
        <circle cx="100" cy="48" r="15" fill="#c49060" />
        <ellipse cx="155" cy="82" rx="18" ry="28" fill="#c48030" opacity="0.8" />
        <circle cx="155" cy="54" r="13" fill="#d4a870" />
        {/* Mugs on table */}
        <rect x="70" y="82" width="8" height="14" rx="2" fill="#8b5020" />
        <rect x="115" y="80" width="9" height="16" rx="2" fill="#6b4010" />
      </svg>
    ),
  },
  {
    id: "paulus-potter",
    name: "Paulus Potter",
    subtitle: "De jonge stier · 1647",
    sockImage: "/product-tin-2.jpeg",
    painting: (
      <svg viewBox="0 0 200 150" className="w-full h-full">
        <defs>
          <linearGradient id="psky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7aaccc" />
            <stop offset="60%" stopColor="#a8c8e0" />
            <stop offset="100%" stopColor="#c8dcea" />
          </linearGradient>
        </defs>
        {/* Sky */}
        <rect width="200" height="150" fill="url(#psky)" />
        {/* Clouds */}
        <ellipse cx="60" cy="35" rx="35" ry="18" fill="white" opacity="0.85" />
        <ellipse cx="85" cy="28" rx="28" ry="14" fill="white" opacity="0.8" />
        <ellipse cx="150" cy="45" rx="30" ry="15" fill="white" opacity="0.75" />
        {/* Ground */}
        <rect x="0" y="90" width="200" height="60" fill="#5a8030" />
        {/* Grass highlights */}
        <ellipse cx="100" cy="95" rx="100" ry="12" fill="#6a9040" />
        {/* Tree */}
        <rect x="170" y="50" width="8" height="50" fill="#4a2a10" />
        <ellipse cx="174" cy="48" rx="20" ry="28" fill="#3a6018" />
        <ellipse cx="174" cy="42" rx="16" ry="22" fill="#4a7020" />
        {/* Bull body */}
        <ellipse cx="95" cy="100" rx="40" ry="25" fill="#7a4820" />
        <ellipse cx="55" cy="100" rx="18" ry="22" fill="#7a4820" />
        {/* Bull head */}
        <ellipse cx="42" cy="88" rx="16" ry="14" fill="#8a5828" />
        {/* Horns */}
        <path d="M32 80 Q20 65 28 62 Q36 60 38 75" fill="none" stroke="#c8a060" strokeWidth="3" />
        <path d="M52 80 Q60 65 56 62 Q50 60 48 74" fill="none" stroke="#c8a060" strokeWidth="3" />
        {/* Legs */}
        <rect x="65" y="120" width="8" height="22" fill="#6a3818" rx="2" />
        <rect x="85" y="120" width="8" height="22" fill="#6a3818" rx="2" />
        <rect x="105" y="120" width="8" height="22" fill="#6a3818" rx="2" />
        <rect x="120" y="120" width="8" height="22" fill="#6a3818" rx="2" />
        {/* Second figure (shepherd) */}
        <rect x="148" y="88" width="10" height="30" fill="#5a3a18" />
        <circle cx="153" cy="83" r="8" fill="#c4905a" />
      </svg>
    ),
  },
]

export default function CollectionPicker() {
  const [active, setActive] = useState(1)

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "#eceae4" }}>
      <div className="relative max-w-5xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            className="text-5xl font-black mb-3"
            style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
          >
            Kies jouw meesterwerk
          </h2>
          <p
            className="text-xl"
            style={{ fontFamily: "var(--font-body)", color: "#6b5a4a" }}
          >
            Welke kunst draag jij?
          </p>
          <div className="ornament-line w-64 mx-auto mt-6">
            <span className="text-sm" style={{ color: "#c9a84c" }}>❦</span>
          </div>
        </div>

        {/* Painting Carousel */}
        <div className="flex items-end justify-center gap-4 md:gap-6 mb-4">
          {artists.map((artist, i) => {
            const isActive = i === active
            return (
              <button
                key={artist.id}
                onClick={() => setActive(i)}
                className="flex flex-col items-center gap-3 group outline-none"
                style={{ transition: "transform 0.3s ease" }}
              >
                {/* Frame */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    width: isActive ? 220 : 140,
                    height: isActive ? 170 : 108,
                    transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    border: isActive ? "4px solid #c9a84c" : "3px solid #c9a84c",
                    boxShadow: isActive
                      ? "0 0 0 1px #9b6e10, 0 0 0 5px #c9a84c, 0 0 0 6px #9b6e10, 0 24px 64px rgba(44,26,14,0.35), 0 0 40px rgba(201,168,76,0.25)"
                      : "0 0 0 1px #9b6e10, 0 0 0 3px #c9a84c, 0 0 0 4px #9b6e10, 0 6px 20px rgba(44,26,14,0.2)",
                    filter: isActive ? "none" : "brightness(0.82) saturate(0.85)",
                    transform: isActive ? "translateY(-12px)" : "translateY(0)",
                    background: "#1a0e05",
                  }}
                >
                  {artist.painting}
                </div>

                {/* Artist name */}
                <span
                  className="text-sm font-semibold transition-colors"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: isActive ? "#2c1a0e" : "#8b7a6a",
                  }}
                >
                  {artist.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active artist detail popup */}
        <div
          className="mx-auto text-center"
          style={{
            maxWidth: 280,
            background: "#f5f0e6",
            border: "1px solid #ddd8cc",
            borderRadius: 4,
            padding: "16px 24px",
            boxShadow: "0 4px 20px rgba(44,26,14,0.10)",
            marginTop: 8,
          }}
        >
          <div
            className="text-lg font-bold mb-1"
            style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
          >
            {artists[active].name}
          </div>
          <div className="ornament-line mb-3 w-32 mx-auto">
            <span className="text-xs" style={{ color: "#c9a84c" }}>◆</span>
          </div>
          <button className="btn-gold px-6 py-2 text-sm font-semibold">
            Zie op sokken
          </button>
        </div>

        {/* Sock images row */}
        <div className="flex justify-center gap-6 mt-16 flex-wrap">
          {artists.map((artist, i) => {
            const isActive = i === active
            return (
              <button
                key={`sock-${artist.id}`}
                onClick={() => setActive(i)}
                className="flex flex-col items-center gap-2 outline-none"
                style={{
                  transition: "all 0.3s ease",
                  transform: isActive ? "scale(1.1)" : "scale(1)",
                  opacity: isActive ? 1 : 0.6,
                }}
              >
                <div
                  className="sock-card rounded-sm overflow-hidden"
                  style={{
                    width: 90,
                    height: 90,
                    padding: 6,
                    boxShadow: isActive
                      ? "0 6px 20px rgba(44,26,14,0.2), 0 0 0 2px #c9a84c"
                      : "0 2px 8px rgba(44,26,14,0.1)",
                  }}
                >
                  <div className="relative rounded-sm overflow-hidden" style={{ width: "100%", height: 78 }}>
                    <Image
                      src={artist.sockImage}
                      alt={`${artist.name} sokken`}
                      fill
                      className="object-cover"
                      sizes="90px"
                    />
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p
            className="text-xl mb-5 font-semibold"
            style={{ fontFamily: "var(--font-serif)", color: "#2c1a0e" }}
          >
            Maak jouw set compleet
          </p>
          <button className="btn-gold px-12 py-4 text-base font-bold">
            Ga verder
          </button>
        </div>

      </div>
    </section>
  )
}
