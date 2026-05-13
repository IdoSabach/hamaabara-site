import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Heebo } from "next/font/google";
import "./globals.css";
import { BAR_NAME, HERO_VIDEO, SITE } from "@/lib/site";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

/** סריף דרמטי לכותרות — מגזין / יין יוקרה, תמיכה בעברית */
const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-display-serif",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: `${BAR_NAME} | בר בירוחם`,
  description: `${BAR_NAME} — ${SITE.tagline}`,
  openGraph: {
    title: `${BAR_NAME} | בר בירוחם`,
    description: `${BAR_NAME} — ${SITE.tagline}`,
    locale: "he_IL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${heebo.variable} ${frankRuhl.variable} h-full scroll-smooth`}
    >
      <head>
        <link rel="preload" href={HERO_VIDEO.src} as="video" type="video/mp4" />
      </head>
      <body className="min-h-svh bg-void font-sans antialiased">{children}</body>
    </html>
  );
}
