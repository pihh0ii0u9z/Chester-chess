// Chester Stockfish worker bootstrap: load the official engine and its WASM
// from same-origin Pages routes to avoid cross-origin worker restrictions.
self.Module = {
  locateFile: function (path) {
    if (path.endsWith(".wasm")) {
      return "/engine/stockfish-19-lite-single.wasm";
    }
    return path;
  }
};
importScripts("/engine/stockfish-19-lite-single.js");
