import { getBuildSize } from "./src/buildSize.js";
import { loadScripts } from "./src/loadScripts.js";

(async () => {
  try {
    const size = await getBuildSize("app");
    console.log("Total size:", size);

    const scripts = await loadScripts(["app"]);
    console.log("Scripts:", scripts);
  } catch (e) {
    console.error("Error:", e.message);
  }
})();