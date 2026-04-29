import { fetchWithRetry } from "./utils.js";

const cache = new Map();

export function getScriptCached(id) {
  if (!cache.has(id)) {
    const promise = fetchWithRetry(id)
      .catch(err => {
        cache.delete(id);
        throw err;
      });

    cache.set(id, promise);
  }
  return cache.get(id);
}