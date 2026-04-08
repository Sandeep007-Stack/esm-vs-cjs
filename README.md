# esm-cjs-fix-2026

Code examples for the article **"ESM vs CJS — Why Your import Still Breaks in 2026 and How to Finally Fix It"**

👉 Read the full article: [stackdevlife.com](https://www.stackdevlife.com/blog/esm-vs-cjs-import-breaks-fix-2026)

---

## What's inside

Each folder has a `broken/` and `fixed/` version. Run the broken one first — see the real error — then run the fixed one.

| Folder | Error covered |
|---|---|
| `01-err-require-esm` | `ERR_REQUIRE_ESM` — CJS trying to require() an ESM package |
| `02-missing-extension` | `ERR_MODULE_NOT_FOUND` — missing `.js` extension in ESM imports |
| `03-dirname` | `ReferenceError: __dirname is not defined` in ESM scope |
| `04-named-exports` | Named export failure when importing from a CJS package |
| `05-dual-pkg-hazard` | Silent dual-instance bug — no error, just broken state |
| `06-full-esm-migration` | Complete before/after migration of a CJS Express app to ESM |

---

## Requirements

- Node.js >= 18
- npm >= 9

---

## How to run each example

```bash
# Clone the repo
git clone https://www.stackdevlife.com/blog/esm-vs-cjs-import-breaks-fix-2026
cd esm-cjs-fix-2026

# Install deps in a specific example
cd 01-err-require-esm/broken
npm install
node index.js        # see the error

cd ../fixed
npm install
node index.js        # see it work
```

---

## Quick reference

```
.mjs extension        → always ESM
.cjs extension        → always CJS
.js extension         → depends on "type" in nearest package.json
  "type": "module"    → .js is ESM
  (no type field)     → .js is CJS (default)
```

---

Made with frustration and too many `ERR_REQUIRE_ESM` errors.  
If this helped, share the article — it took a while to map all five cases.
