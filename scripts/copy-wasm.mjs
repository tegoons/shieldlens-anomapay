// Copies the ARM WASM binary next to the static site so initSdk() can fetch
// it same-origin on GitHub Pages. The SDK resolves it as
// ../../generated/web/wasm-bindgen/index_bg.wasm relative to the bundle,
// and the bundle lives in assets/js/, so the target is repo-root generated/.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const src = "node_modules/@anomaorg/arm-bindings/generated/web/wasm-bindgen/index_bg.wasm";
const dst = "generated/web/wasm-bindgen/index_bg.wasm";
mkdirSync(dirname(dst), { recursive: true });
copyFileSync(src, dst);
console.log("copied", src, "->", dst);
