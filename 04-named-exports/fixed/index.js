// Fix: import the default export, then destructure what you need
// Node wraps the CJS module.exports object as the ESM default export
// So you pull the whole thing first, then pick from it

import _ from "lodash";

const { chunk, flatten, groupBy } = _;

const arr = [1, 2, 3, 4, 5, 6];

console.log("chunk(arr, 2)         :", chunk(arr, 2));
console.log("flatten([[1,2],[3,4]]):", flatten([[1, 2], [3, 4]]));
console.log('groupBy words by length:', groupBy(["one", "two", "three"], "length"));

// You can also use methods directly from the default import
console.log("\nDirect from _ import:");
console.log("_.chunk:", _.chunk([1, 2, 3, 4], 2));

// Why this works:
// lodash sets module.exports = _ (the full lodash object)
// Node's ESM interop wraps that as: export default _
// So 'import _' gives you the full lodash — same as require('lodash') in CJS
