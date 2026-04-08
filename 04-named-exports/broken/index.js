// lodash is a CJS package — it exports a single module.exports object
// When Node does the ESM interop, it wraps module.exports as the DEFAULT export
// Named imports only work if the package explicitly defines them in its "exports" field
// lodash does not — so this throws:
// SyntaxError: The requested module 'lodash' does not provide an export named 'chunk'

import { chunk, flatten, groupBy } from "lodash";

const arr = [1, 2, 3, 4, 5, 6];
console.log("chunk:", chunk(arr, 2));
console.log("flatten:", flatten([[1, 2], [3, 4]]));
console.log("groupBy:", groupBy(["one", "two", "three"], "length"));
