"use client";

import { useState } from "react";

export default function StockCounter() {
  const [count, setCount] = useState(10);

  return (
    <div>
      <h3>Stock: {count}</h3>
      <button onClick={() => setCount(count - 1)}>
        Add to Cart
      </button>
    </div>
  );
}