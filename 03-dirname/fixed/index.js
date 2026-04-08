// ESM gives you import.meta.url instead of __dirname / __filename
// import.meta.url is the full file:// URL of the current module
// We convert it to a path using fileURLToPath from the built-in 'url' module

import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

// --- Pattern 1: manual reconstruction (works on all Node 14+) ---
const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const configPath = path.join(__dirname, "config", "settings.json");
const publicDir  = path.resolve(__dirname, "..", "public");

console.log("Pattern 1 — fileURLToPath + dirname:");
console.log("  __filename :", __filename);
console.log("  __dirname  :", __dirname);
console.log("  configPath :", configPath);
console.log("  publicDir  :", publicDir);

// --- Pattern 2: import.meta.dirname (Node 21.2+) ---
// Cleaner, no imports needed, but requires a newer Node version
if (import.meta.dirname) {
  console.log("\nPattern 2 — import.meta.dirname (Node 21.2+):");
  console.log("  import.meta.dirname :", import.meta.dirname);
  console.log("  import.meta.filename:", import.meta.filename);
}
