import { repo } from "./repo.js";
import { semaphore } from "./semaphore.js";

export async function fetchWithRetry(id, retries = 3, delay = 200) {
  try {
    await semaphore.acquire();
    const res = await repo.getScript(id);
    semaphore.release();
    return res;
  } catch (e) {
    semaphore.release();

    if (retries === 0) throw e;

    await new Promise(r => setTimeout(r, delay));
    return fetchWithRetry(id, retries - 1, delay * 2);
  }
}