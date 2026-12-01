"use client";

import { useEffect, useState } from "react";
import CallChip from "./react-bits/CallChip";

export default function LoadStatusChip({ ready }: { ready: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setDismissed(true), 6500);
    return () => window.clearTimeout(timer);
  }, [ready]);

  if (!ready || dismissed) return null;
  return <div className="load-status-chip"><CallChip name="Portfolio" argument="Ready to explore" status="done" color="#f4dec4" surfaceColor="#211810" doneColor="#eda95d" progressColor="#eda95d" showTimer={false} size={38} radius={999} /></div>;
}
