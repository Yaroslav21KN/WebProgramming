export const repo = {
  async getScript(id) {
    await new Promise(r => setTimeout(r, Math.random() * 1000));

    const db = {
      app: { size: 10, deps: ["lib1", "lib2"], content: "app code" },
      lib1: { size: 5, deps: ["core"], content: "lib1 code" },
      lib2: { size: 6, deps: ["core"], content: "lib2 code" },
      core: { size: 3, deps: [], content: "core code" }
    };

    if (!db[id]) throw new Error("Server is unavailable");

    return { id, ...db[id] };
  }
};