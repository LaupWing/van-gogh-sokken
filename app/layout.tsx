import type { Metadata } from "next"
import { Playfair_Display, Crimson_Text } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
})

const crimson = Crimson_Text({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  title: "Van Gogh Sokken — Draagbare Kunst",
  description: "Exclusieve sokkensets geïnspireerd door de meesterwerken van Vincent van Gogh. Een zorgvuldig samengestelde collectie van 5 paar hoogwaardige sokken, verpakt in een luxe blik.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className={`${playfair.variable} ${crimson.variable}`}>
      <body>{children}</body>
    </html>
  )
}
