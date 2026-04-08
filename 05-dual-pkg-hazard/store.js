// Simulates a singleton — like a cache, event bus, or state store
// In a real app this could be: a database connection pool, an in-memory cache,
// a plugin registry, or any shared mutable state

export const store = {
  items: [],
  add(item) {
    this.items.push(item);
  },
  get() {
    return this.items;
  },
};
