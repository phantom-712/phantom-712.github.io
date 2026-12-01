"use client";

import { useEffect, useRef, useState } from "react";
import PeekRating from "./react-bits/PeekRating";

const ENDPOINT = process.env.NEXT_PUBLIC_FEEDBACK_ENDPOINT || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8787/api/feedback" : "");
const VISITOR_KEY = "ansuman-portfolio-feedback-visitor";
const LABELS = ["Needs work", "Okay", "Good", "Great", "Loved it"];

export default function SiteFeedback() {
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const visitorRef = useRef<string | null>(null);

  useEffect(() => {
    if (!ENDPOINT) return;
    let visitor: string | null = null;
    try { visitor = localStorage.getItem(VISITOR_KEY); } catch { /* Submission still works with a session-only identifier. */ }
    if (!visitor) return;
    visitorRef.current = visitor;
    const controller = new AbortController();
    fetch(`${ENDPOINT}?visitorId=${encodeURIComponent(visitor)}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((result) => { if (result?.rating >= 1 && result.rating <= 5) { setRating(result.rating); setStatus("saved"); } })
      .catch(() => { /* Keep the rating control available if restoring a vote fails. */ });
    return () => controller.abort();
  }, []);

  const saveRating = async (value: number) => {
    if (status === "saving" || value < 1 || value > 5) return;
    setRating(value);
    setStatus("saving");
    try {
      if (!ENDPOINT) throw new Error("Feedback endpoint not configured");
      if (!visitorRef.current) {
        visitorRef.current = crypto.randomUUID();
        try { localStorage.setItem(VISITOR_KEY, visitorRef.current); } catch { /* The database remains the source of truth. */ }
      }
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId: visitorRef.current, rating: value }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw new Error("Rating was not saved");
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  };

  return <div className="site-feedback" aria-labelledby="feedback-heading">
    <h3 id="feedback-heading">How was your visit?</h3>
    <PeekRating value={rating} onChange={saveRating} labels={LABELS} allowClear={false} activeColor="#eda95d" idleColor="#5f4c3b" tipColor="#2b1e14" tipTextColor="#ffe1b9" ariaLabel="Rate this portfolio" disabled={!ENDPOINT || status === "saving"} size={27} />
    <p className="feedback-status" role="status">
      {!ENDPOINT ? "Visitor feedback is coming soon." : status === "saving" ? "Saving your rating…" : status === "saved" ? "Thank you — your rating is saved." : status === "error" ? <>Couldn&apos;t save your rating. <button type="button" onClick={() => saveRating(rating)}>Try again</button></> : "Anonymous feedback. No sign-in needed."}
    </p>
  </div>;
}
