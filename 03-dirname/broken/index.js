// __dirname and __filename are CJS globals
// They are injected by Node's CJS module wrapper — they do not exist in ESM
// This will throw: ReferenceError: __dirname is not defined in ES module scope

import path from "path";

// Common use case: building file paths relative to current file
const configPath = path.join(__dirname, "config", "settings.json");
const publicDir  = path.resolve(__dirname, "..", "public");

console.log("Config path:", configPath);
console.log("Public dir:", publicDir);
