import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import SmoothScroll from "../components/SmoothScroll";
import PortfolioGlowCursor from "../components/PortfolioGlowCursor";
import MemProbe from "../components/MemProbe";
import { PROFILE } from "../lib/data";

import "./globals.css";
import "./evolution.css";
import "./personal.css";

// Absolute-URL base for canonical links, OG/Twitter images, and the sitemap.
// Env var wins on Vercel previews; falls back to the production domain.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  // 300 was loaded but never referenced anywhere in globals.css or TSX
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Ansuman Patra: AI/ML Engineer & Undergraduate Researcher",
  description:
    "Ansuman Patra's developer portfolio: Computer vision, vision-language models, and applied machine learning.",
  keywords: [
    "Ansuman Patra",
    "AI developer",
    "undergraduate researcher",
    "vision-language models",
    "machine learning portfolio",
    "deep learning",
    "geospatial AI",
    "computer vision",
    "graph neural networks",
    "Next.js portfolio",
  ],
  openGraph: {
    title: "Ansuman Patra: AI/ML Engineer & Undergraduate Researcher",
    description:
      "Ansuman Patra's developer portfolio: AI/ML tools, computer vision, and real-world software engineering.",
    type: "website",
    url: "/",
    siteName: "Ansuman Patra",
    // og:image is injected automatically by app/opengraph-image.jpeg
  },
  twitter: {
    card: "summary_large_image",
    title: "Ansuman Patra: AI/ML Engineer & Undergraduate Researcher",
    description:
      "AI/ML tools, computer vision, and real-world software engineering projects by Ansuman Patra.",
    // twitter:image is injected automatically by app/twitter-image.jpeg
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0B09",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Kick off hero-critical asset fetches from the initial HTML instead of
  // waiting for client JS to evaluate useGLTF.preload — parallel with the
  // JS download, shortens the preloader's wall time on cold loads.
  preload("/assets/hardware_laptop.glb", { as: "fetch", crossOrigin: "anonymous" });
  // crossOrigin must match THREE's loaders (anonymous) or the preloaded
  // response has a different credentials mode and both textures download twice.
  preload("/assets/textures/bg.jpg", { as: "image", crossOrigin: "anonymous" });
  preload("/assets/textures/Mac Keyboard.jpg", {
    as: "image",
    crossOrigin: "anonymous",
  });

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`history.scrollRestoration = "manual";
if (!location.hash) window.scrollTo(0, 0);`}
        </Script>
        {/* Film-grain noise overlay — fixed, pointer-events-none, adds physical texture */}
        <div className="grain-overlay" aria-hidden="true" />
        {/* Person structured data for name-search rich results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ansuman Patra",
              url: SITE_URL,
              jobTitle: PROFILE.headline,
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Indian Institute of Technology (BHU), Varanasi",
              },
              sameAs: [
                "https://github.com/phantom-712",
                "https://linkedin.com/in/ansuman-patra-0a1a47312",
                PROFILE.x,
              ],
            }),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
        <PortfolioGlowCursor />
        {/* Temporary OOM-investigation HUD — renders nothing without ?memprobe */}
        <MemProbe />

      </body>
    </html>
  );
}
