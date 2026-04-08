// Consumer B is a .cjs file — it loads store via dynamic import
// In a real dual-package scenario (package ships both ESM and CJS),
// these two consumers would pull DIFFERENT instances of the same module

// We simulate this by creating a local copy of the store object
// to show what happens when state doesn't share

const localStore = {
  items: [],
  add(item) { this.items.push(item); },
  get() { return this.items; },
};

function addFromB(item) {
  localStore.add(item);
}

function getFromB() {
  return localStore.get();
}

module.exports = { addFromB, getFromB };
