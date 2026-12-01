"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useEffectMedia } from "../lib/useEffectMedia";

const DitherVeil = dynamic(() => import("./react-bits/DitherVeil"), { ssr: false });
const ARTWORK = "/assets/projects/mushroom.png";

export default function ContactPlayground() {
  const figureRef = useRef<HTMLElement>(null);
  const [nearby, setNearby] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const effectsEnabled = useEffectMedia();

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    const observer = new IntersectionObserver(([entry]) => setNearby(entry.isIntersecting), { rootMargin: "160px" });
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figureRef} className={`contact-playground${showOriginal ? " is-original" : ""}`} aria-labelledby="playground-title">
      <div className="contact-playground-header">
        <span className="ed-eyebrow" id="playground-title">One last experiment</span>
        <span>Mushroom Grove · Blender</span>
      </div>
      <div className="contact-playground-stage">
        <Image src={ARTWORK} alt="My Blender render of pink spotted mushrooms and foliage in a purple-lit grove" fill sizes="(max-width: 767px) 90vw, 44vw" className="contact-playground-fallback" />
        {nearby && effectsEnabled && !showOriginal && (
          <DitherVeil
            src={ARTWORK}
            fit="cover"
            pattern="bayer"
            pixelSize={3}
            inkColor="#100d0a"
            paperColor="#c6a16a"
            rimColor="#ffff5f"
            revealRadius={100}
            softness={0.65}
            linger={1.4}
            rim={0.08}
            wander={false}
            clickBurst
            className="contact-playground-veil"
          />
        )}
      </div>
      <figcaption>
        <span>{effectsEnabled ? "Move to reveal. Click for a ripple." : "A scene from my school projects."}</span>
        <button type="button" aria-pressed={showOriginal} onClick={() => setShowOriginal((shown) => !shown)}>
          {showOriginal ? "Restore veil" : "Reveal artwork"}
        </button>
      </figcaption>
    </figure>
  );
}
