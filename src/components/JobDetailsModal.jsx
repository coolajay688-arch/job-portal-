import React, { useEffect } from "react";
import Button from "./Button.jsx";

export default function JobDetailsModal({ job, open, onClose, onApply }) {
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  if (!open || !job) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
      onMouseDown={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-black/10 bg-white text-slate-900 shadow-2xl dark:border-white/10 dark:bg-slate-950 dark:text-slate-100"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-3 border-b border-black/10 p-5 dark:border-white/10">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold">{job.title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {job.company} • {job.location} • {job.type}
            </p>
          </div>
          <button
            type="button"
            className="rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-5">
          <h3 className="text-sm font-semibold">Job Description</h3>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
            {job.description}
          </p>

          <h3 className="mt-5 text-sm font-semibold">Required Skills</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {job.skills.map((s) => (
              <span
                key={s}
                className="rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-black/10 dark:bg-white/5 dark:text-slate-200 dark:ring-white/10"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={onClose} className="sm:w-auto">
              Close
            </Button>
            <Button onClick={() => onApply(job)} className="sm:w-auto">
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
