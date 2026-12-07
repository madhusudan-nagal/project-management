import { useState } from "react";

// "Priya Patel" → "PP"
const initials = (name = "") =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// a round photo; if there's no photo (or it fails to load), show initials instead
export default function Avatar({ src, name, className = "h-9 w-9 text-sm" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        title={name}
        className={`grid place-items-center shrink-0 rounded-full font-semibold bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200 ${className}`}
      >
        {initials(name)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      title={name}
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full object-cover ${className}`}
    />
  );
}
