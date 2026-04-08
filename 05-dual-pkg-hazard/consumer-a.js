// Consumer A loads store via ESM static import
import { store } from "./store.js";

export function addFromA(item) {
  store.add(item);
}

export function getFromA() {
  return store.get();
}
