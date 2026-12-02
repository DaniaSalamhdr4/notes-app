"use client";

import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString());
    update();
    const id = setInterval(update, 1000);

    return () => clearInterval(id);
  }, []);

  return <p className="mt-6 text-lg">Time: {time || "..."}</p>;
}
