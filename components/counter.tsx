"use client";

import { useState } from "react";

type CounterProps = {
  title: string;
};

export default function Counter({ title }: CounterProps) {
  const [count, setCount] = useState(0);

  return (
    <div className="mt-6 rounded border p-4">
      <h2 className="text-xl font-bold">
        {title}: {count}
      </h2>
      <button
        className="mt-3 rounded bg-blue-600 px-4 py-2 text-white"
        onClick={() => setCount(count + 1)}
      >
        +1
      </button>
    </div>
  );
}
