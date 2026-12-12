const allowed = new Set(["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]);

export async function onRequest({ params }) {
  const file = params.file;
  if (!allowed.has(file)) return new Response("Not found", { status: 404 });

  try {
    const upstream = await fetch("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/" + file, {
      cf: { cacheEverything: true, cacheTtl: 86400 }
    });
    if (!upstream.ok) return new Response("Stockfish CDN returned " + upstream.status, { status: 502 });

    // Build clean headers: do not forward upstream content-encoding/content-length
    // because the edge fetch may already have decoded the response body.
    const headers = new Headers({
      "Cache-Control": "public, max-age=86400",
      "Access-Control-Allow-Origin": "*",
      "Content-Type": file.endsWith(".wasm") ? "application/wasm" : "text/javascript; charset=utf-8"
    });
    return new Response(upstream.body, { status: 200, headers });
  } catch (error) {
    return new Response("Stockfish proxy error: " + (error && error.message || String(error)), { status: 502 });
  }
}
