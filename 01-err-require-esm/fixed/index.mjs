// Fix B: Use a .mjs file — always treated as ESM by Node regardless of package.json
// You can import ESM packages directly with static import

import chalk from "chalk";

console.log(chalk.green("Fix B works: .mjs file uses static import"));
console.log(chalk.cyan("Node always treats .mjs as ESM — no package.json config needed"));
