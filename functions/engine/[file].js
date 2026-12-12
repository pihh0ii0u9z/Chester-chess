const allowed = new Set(["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]);
const sources = [
  file => "https://github.com/nmrugg/stockfish.js/releases/download/v19.0.2/" + file,
  file => "https://unpkg.com/stockfish@19.0.2/" + file,
  file => "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/" + file
];

export async function onRequest({ params }) {
  const file = params.file;
  if (!allowed.has(file)) return new Response("Not found", { status: 404 });

  for (const makeUrl of sources) {
    try {
      const upstream = await fetch(makeUrl(file), { redirect: "follow" });
      if (!upstream.ok) continue;
      const headers = new Headers({
        "Cache-Control": "public, max-age=86400",
        "Access-Control-Allow-Origin": "*",
        "Content-Type": file.endsWith(".wasm") ? "application/wasm" : "text/javascript; charset=utf-8"
      });
      return new Response(upstream.body, { status: 200, headers });
    } catch (_) {
      // Try the next public mirror.
    }
  }

  return new Response("All Stockfish mirrors failed for " + file, {
    status: 502,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
  });
}
