// DUAL PACKAGE HAZARD DEMO
//
// This is the sneakiest ESM/CJS bug because it throws NO error.
// Your code runs. It just doesn't work the way you expect.
//
// What happens in a real dual-package scenario:
//   - A package ships both ESM (index.mjs) and CJS (index.cjs)
//   - Part of your app loads it via ESM import  → instance #1
//   - Another part loads it via require()       → instance #2
//   - They are two SEPARATE objects in memory
//   - State written to #1 is invisible to #2 and vice versa
//
// This demo simulates that with two separate consumers

import { addFromA, getFromA } from "./consumer-a.js";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { addFromB, getFromB } = require("./consumer-b.cjs");

// Consumer A adds an item through the ESM store
addFromA("item-from-A");

// Consumer B adds an item through its own store (simulates CJS instance)
addFromB("item-from-B");

console.log("=== Dual Package Hazard Demo ===\n");

console.log('Consumer A added "item-from-A" to the store');
console.log('Consumer B added "item-from-B" to the store');
console.log("");
console.log("Reading from A:", getFromA()); // ['item-from-A']
console.log("Reading from B:", getFromB()); // ['item-from-B']
console.log("");
console.log("Notice: each consumer only sees its OWN items.");
console.log("They are operating on two separate store instances.");
console.log("");
console.log("In a real app this means:");
console.log("  - A cache populated by ESM code is empty when CJS code reads it");
console.log("  - A plugin registered via one path is missing from the other");
console.log("  - A singleton is not actually a singleton");
console.log("");
console.log("Fix: pick ONE module system and use it consistently everywhere.");
