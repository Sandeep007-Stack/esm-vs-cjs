const path = require("path");

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

// __dirname works in CJS — it's injected by Node's module wrapper
function buildFilePath(...segments) {
  return path.join(__dirname, "..", ...segments);
}

module.exports = { formatDate, buildFilePath };
