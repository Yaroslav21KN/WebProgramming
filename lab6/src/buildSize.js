import { getScriptCached } from "./cache.js";

export async function getBuildSize(id, visited = new Set(), path = new Set()) {
  if (path.has(id)) throw new Error("Circular dependency");

  if (visited.has(id)) return 0;

  path.add(id);

  const script = await getScriptCached(id);
  visited.add(id);

  const sizes = await Promise.all(
    script.deps.map(dep =>
      getBuildSize(dep, visited, new Set(path))
    )
  );

  return script.size + sizes.reduce((a, b) => a + b, 0);
}