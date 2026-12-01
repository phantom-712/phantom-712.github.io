"use client";

import dynamic from "next/dynamic";
import { useEffectMedia } from "../lib/useEffectMedia";

const GlowCursor = dynamic(() => import("./react-bits/GlowCursor"), { ssr: false });

export default function PortfolioGlowCursor() {
  const enabled = useEffectMedia();
  if (!enabled) return null;

  return (
    <GlowCursor
      className="portfolio-glow"
      color="#ffff5f"
      intensity={0.75}
      glow={0.5}
      followSpeed={0.1}
      quality="low"
      maxDevicePixelRatio={1.25}
      clickBurst={false}
      aria-hidden="true"
    />
  );
}
