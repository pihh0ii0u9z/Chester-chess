const assets = {
  "stockfish-19-lite-single.js": "858403991",
  "stockfish-19-lite-single.wasm": "858404026"
};

export async function onRequest({ params }) {
  const file = params.file;
  const assetId = assets[file];
  if (!assetId) return new Response("Not found", { status: 404 });

  try {
    const upstream = await fetch("https://api.github.com/repos/nmrugg/stockfish.js/releases/assets/" + assetId, {
      headers: {
        "Accept": "application/octet-stream",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "ChesterChess/1.0"
      },
      redirect: "follow"
    });
    if (!upstream.ok) {
      return new Response("GitHub Stockfish asset fetch failed: " + upstream.status, {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    const headers = new Headers({
      "Cache-Control": "public, max-age=86400",
      "Content-Type": file.endsWith(".wasm") ? "application/wasm" : "text/javascript; charset=utf-8"
    });
    return new Response(upstream.body, { status: 200, headers });
  } catch (error) {
    return new Response("GitHub Stockfish asset error: " + (error && error.message || String(error)), {
      status: 502,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
}
