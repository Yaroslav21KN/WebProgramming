import { getScriptCached } from "./cache.js";

export async function loadScripts(ids) {
  const result = [];
  const visited = new Set();

  async function dfs(id, path = new Set()) {
    if (path.has(id)) throw new Error("Circular dependency");

    if (visited.has(id)) return;

    path.add(id);

    const script = await getScriptCached(id);
    visited.add(id);

    await Promise.all(
      script.deps.map(dep => dfs(dep, new Set(path)))
    );

    result.push({
      id: script.id,
      content: script.content
    });
  }

  await Promise.all(ids.map(id => dfs(id)));

  return result;
}