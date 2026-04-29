export class Semaphore {
  constructor(limit) {
    this.limit = limit;
    this.active = 0;
    this.queue = [];
  }

  async acquire() {
    if (this.active < this.limit) {
      this.active++;
      return;
    }
    return new Promise(res => this.queue.push(res));
  }

  release() {
    this.active--;
    if (this.queue.length) {
      this.active++;
      this.queue.shift()();
    }
  }
}

export const semaphore = new Semaphore(3);