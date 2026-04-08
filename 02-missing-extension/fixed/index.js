// ESM requires explicit file extensions — always
// CJS resolved './utils' → './utils.js' automatically
// ESM does not. You must write the full path including extension.

import { greet } from "./utils.js";          // explicit .js
import { DB_HOST } from "./config/index.js"; // explicit .js on index file too

console.log(greet("Sandeep"));
console.log("DB host:", DB_HOST);
