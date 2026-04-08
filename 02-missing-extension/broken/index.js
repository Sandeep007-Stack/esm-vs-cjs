// This is ESM ("type": "module" in package.json)
// In ESM, Node does NOT auto-resolve extensions or directory index files
// This will throw: ERR_MODULE_NOT_FOUND

import { greet } from "./utils";         // missing .js extension
import { DB_HOST } from "./config/index"; // missing .js extension

console.log(greet("Sandeep"));
console.log("DB host:", DB_HOST);
