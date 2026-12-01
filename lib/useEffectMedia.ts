"use client";

import { useSyncExternalStore } from "react";

export const POINTER_EFFECT_MEDIA = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function useEffectMedia() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(POINTER_EFFECT_MEDIA);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(POINTER_EFFECT_MEDIA).matches,
    () => false,
  );
}
