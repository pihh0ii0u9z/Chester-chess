// Chester Stockfish worker bootstrap: load the official engine and its WASM
// from same-origin Pages routes to avoid cross-origin worker restrictions.
self.addEventListener("error", function (event) {
  self.postMessage("chester-worker-error:" + (event.message || "unknown") + " @ " + (event.filename || "") + ":" + (event.lineno || 0));
});
self.addEventListener("unhandledrejection", function (event) {
  const reason = event.reason && (event.reason.stack || event.reason.message) || String(event.reason || "unknown");
  self.postMessage("chester-worker-rejection:" + reason);
});
self.Module = {
  locateFile: function (path) {
    if (path.endsWith(".wasm")) {
      return "https://huggingface.co/cstr/stockfish-js-wasm/resolve/main/stockfish-18-lite-single.wasm?download=true";
    }
    return path;
  }
};
importScripts("/engine/stockfish-18-lite-single.js");
