import React, { useEffect, useState } from "react";

function formatTimeLeft(diff: number) {
  if (diff <= 0) return "Ended";
  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days > 0) return `${days} day${days > 1 ? "s" : ""}, ${hours} hour${hours !== 1 ? "s" : ""}`;
  if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""}, ${minutes} minute${minutes !== 1 ? "s" : ""}`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""}, ${seconds} second${seconds !== 1 ? "s" : ""}`;
  return `${seconds} second${seconds !== 1 ? "s" : ""}`;
}

// @ts-ignore
// This component should only be rendered on the client to avoid hydration mismatch
export default function Countdown({ endsAt }: { endsAt: string | Date }) {
  const [text, setText] = useState(() => {
    const diff = new Date(endsAt).getTime() - Date.now();
    return formatTimeLeft(diff);
  });
  const [isEnding, setIsEnding] = useState(() => {
    const diff = new Date(endsAt).getTime() - Date.now();
    return diff > 0 && diff < 5 * 60 * 1000;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(endsAt).getTime() - Date.now();
      setText(formatTimeLeft(diff));
      setIsEnding(diff > 0 && diff < 5 * 60 * 1000);
    }, 1000);
    return () => clearInterval(interval);
  }, [endsAt]);

  return (
    <span className={
      `font-semibold${isEnding ? " text-error" : ""}`
    }>
      {text}
    </span>
  );
}
