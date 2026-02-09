import React from "react";
import Button from "./Button.jsx";
import Badge from "./Badge.jsx";

export default function JobCard({ job, onView }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-lg shadow-black/5 transition hover:-translate-y-0.5 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold">{job.title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {job.company}
          </p>
        </div>
        <Badge>{job.type}</Badge>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-700 dark:text-slate-200">
        <span className="rounded-xl bg-black/5 px-3 py-1.5 ring-1 ring-black/10 dark:bg-white/5 dark:ring-white/10">
          📍 {job.location}
        </span>
      </div>

      <div className="mt-5">
        <Button onClick={() => onView(job)} className="w-full">
          View Details
        </Button>
      </div>
    </div>
  );
}
