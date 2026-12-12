const assets = {
  "stockfish.js": "https://raw.githubusercontent.com/ArneVogel/listudy/804b69bc5ef436e7786c8b96dadcb3ef756c06ec/assets/static/stockfish/js/stockfish.js",
  "stockfish.wasm": "https://raw.githubusercontent.com/ArneVogel/listudy/804b69bc5ef436e7786c8b96dadcb3ef756c06ec/assets/static/stockfish/js/stockfish.wasm"
};

export async function onRequest({ params }) {
  const url = assets[params.file];
  if (!url) return new Response("Not found", { status: 404 });

  try {
    const upstream = await fetch(url, { redirect: "follow" });
    if (!upstream.ok) {
      return new Response("Stockfish mirror returned " + upstream.status, {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    const headers = new Headers({
      "Cache-Control": "public, max-age=86400",
      "Content-Type": params.file.endsWith(".wasm") ? "application/wasm" : "text/javascript; charset=utf-8"
    });
    return new Response(upstream.body, { status: 200, headers });
  } catch (error) {
    return new Response("Stockfish mirror error: " + (error && error.message || String(error)), {
      status: 502,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
}
