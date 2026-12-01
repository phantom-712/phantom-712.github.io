const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").includes(origin);
    const headers = { "Content-Type": "application/json", "Cache-Control": "no-store", Vary: "Origin" };
    if (allowed) headers["Access-Control-Allow-Origin"] = origin;
    const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
    const url = new URL(request.url);
    if (url.pathname !== "/api/feedback") return json({ error: "Not found" }, 404);
    if (!allowed) return json({ error: "Origin not allowed" }, 403);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
      ...headers, "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type",
    } });

    try {
      if (request.method === "GET") {
        const visitorId = url.searchParams.get("visitorId");
        if (!visitorId || !UUID.test(visitorId)) return json({ error: "Valid visitorId required" }, 400);
        const existing = await env.DB.prepare("SELECT rating FROM feedback WHERE visitor_id = ?").bind(visitorId).first();
        return json({ rating: existing?.rating ?? null });
      }
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      if (!request.headers.get("Content-Type")?.startsWith("application/json")) return json({ error: "JSON required" }, 415);
      if (Number(request.headers.get("Content-Length")) > 2048) return json({ error: "Request too large" }, 413);
      const body = await request.text();
      if (body.length > 2048) return json({ error: "Request too large" }, 413);
      let value;
      try { value = JSON.parse(body); } catch { return json({ error: "Invalid JSON" }, 400); }
      const { visitorId, rating } = value || {};
      if (!UUID.test(visitorId || "") || !Number.isInteger(rating) || rating < 1 || rating > 5) return json({ error: "Choose a rating from 1 to 5" }, 400);
      await env.DB.prepare("INSERT INTO feedback (visitor_id, rating) VALUES (?, ?) ON CONFLICT(visitor_id) DO UPDATE SET rating = excluded.rating, updated_at = CURRENT_TIMESTAMP")
        .bind(visitorId, rating).run();
      return json({ saved: true, rating });
    } catch {
      return json({ error: "Feedback storage unavailable" }, 503);
    }
  },
};
