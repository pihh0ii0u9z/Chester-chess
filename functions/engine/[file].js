const allowed = new Set(["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]);

export async function onRequest({ params }) {
  const file = params.file;
  if (!allowed.has(file)) return new Response("Not found", { status: 404 });

  const upstreamUrl = "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/" + file;
  const upstream = await fetch(upstreamUrl, {
    cf: { cacheEverything: true, cacheTtl: 86400 }
  });

  const headers = new Headers(upstream.headers);
  headers.set("Cache-Control", "public, max-age=86400");
  headers.set("Access-Control-Allow-Origin", "*");
  if (file.endsWith(".js")) headers.set("Content-Type", "text/javascript; charset=utf-8");
  if (file.endsWith(".wasm")) headers.set("Content-Type", "application/wasm");

  return new Response(upstream.body, {
    status: upstream.status,
    headers
  });
}
