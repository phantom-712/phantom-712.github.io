import assert from "node:assert/strict";

const endpoint = "http://127.0.0.1:8787/api/feedback";
const visitorId = "00000000-0000-4000-8000-000000000001";
const origin = "http://localhost:3101";
const read = () => fetch(`${endpoint}?visitorId=${visitorId}`, { headers: { Origin: origin } });
const vote = (rating, extra = {}) => fetch(endpoint, {
  method: "POST", headers: { Origin: origin, "Content-Type": "application/json", ...extra },
  body: JSON.stringify({ visitorId, rating }),
});

let response = await vote(4);
assert.equal(response.status, 200);
assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
assert.deepEqual(await response.json(), { saved: true, rating: 4 });
assert.equal((await (await read()).json()).rating, 4);
response = await vote(2);
assert.equal(response.status, 200);
assert.equal((await (await read()).json()).rating, 2);
assert.equal((await vote(6)).status, 400);
assert.equal((await vote(2.5)).status, 400);
assert.equal((await vote(3, { Origin: "https://unrelated.example" })).status, 403);
assert.equal((await vote(3, { "Content-Type": "text/plain" })).status, 415);
assert.equal((await (await read()).json()).rating, 2, "Rejected submissions must not change the stored rating");
response = await fetch(endpoint, { method: "OPTIONS", headers: { Origin: origin, "Access-Control-Request-Method": "POST" } });
assert.equal(response.status, 204);
assert.ok(response.headers.get("Access-Control-Allow-Methods").includes("POST"));
console.log("PASS: stored ratings can be read and updated; invalid scores and origins are rejected; CORS preflight works.");
