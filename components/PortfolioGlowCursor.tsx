"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useEffectMedia } from "../lib/useEffectMedia";

const GlowCursor = dynamic(() => import("./react-bits/GlowCursor"), { ssr: false });

export default function PortfolioGlowCursor() {
  const eligible = useEffectMedia();
  const [enabled, setEnabled] = useState(false);
  if (!eligible) return null;

  return <>
    {enabled && <GlowCursor className="portfolio-glow" color="#ffff5f" intensity={0.75} glow={0.5} followSpeed={0.1} quality="low" maxDevicePixelRatio={1.25} clickBurst={false} aria-hidden="true" />}
    <button type="button" className="cursor-glow-toggle" aria-label="Cursor glow" aria-pressed={enabled} title={`Turn cursor glow ${enabled ? "off" : "on"}`} onClick={() => setEnabled((active) => !active)}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>
      <span>Cursor glow</span><span className="cursor-glow-state">{enabled ? "On" : "Off"}</span>
    </button>
  </>;
}
