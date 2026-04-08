// Fix A: Stay in CJS but use dynamic import()
// dynamic import() works inside CJS files and returns a Promise
// This is your escape hatch when you cannot migrate the whole file to ESM

async function main() {
  // Note: chalk's default export is the function itself
  const { default: chalk } = await import("chalk");

  console.log(chalk.green("Fix A works: dynamic import() inside CJS"));
  console.log(chalk.yellow("You can use ESM-only packages this way"));
  console.log(chalk.blue("No ERR_REQUIRE_ESM — Promise resolved cleanly"));
}

main().catch(console.error);
