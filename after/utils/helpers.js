import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

// __dirname does not exist in ESM — reconstruct it from import.meta.url
const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

export function formatDate(date) {
  return date.toISOString().split("T")[0];
}

// Now behaves exactly like the CJS version
export function buildFilePath(...segments) {
  return path.join(__dirname, "..", ...segments);
}
