import React from "react";

export default function Badge({ children }) {
  return (
    <span className="shrink-0 rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-500/20 dark:text-indigo-200">
      {children}
    </span>
  );
}
