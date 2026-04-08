// This file is CJS (no "type": "module" in package.json)
// chalk v5+ is ESM-only — it dropped CJS support
// This will throw: Error [ERR_REQUIRE_ESM]

const chalk = require("chalk");

console.log(chalk.green("This will never print"));
