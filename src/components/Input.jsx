import React from "react";

export default function Input({ className = "", ...props }) {
  return (
    <input
      className={`w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-slate-400 ${className}`}
      {...props}
    />
  );
}
