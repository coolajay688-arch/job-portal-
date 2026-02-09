import React, { useMemo, useState } from "react";
import { jobs as JOBS } from "./data/jobs.js";
import JobList from "./components/JobList.jsx";
import JobDetailsModal from "./components/JobDetailsModal.jsx";
import Toast from "./components/Toast.jsx";
import Button from "./components/Button.jsx";
import Input from "./components/Input.jsx";

export default function App() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [toastOpen, setToastOpen] = useState(false);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return JOBS;
    return JOBS.filter((j) => {
      return (
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.type.toLowerCase().includes(q)
      );
    });
  }, [search]);

  const openDetails = (job) => setSelected(job);
  const closeDetails = () => setSelected(null);

  const applyJob = () => {
    setToastOpen(true);
    closeDetails();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top bar */}
      <header className="sticky top-0 z-10 border-b border-black/10 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/60">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Available Jobs</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Find Your Job listing UI (Below)
              </p>
            </div>

            {/* Search input (UI only required by task, but filtering is ok) */}
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-80">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title, company, location, type..."
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
                  >
                    Clear
                  </button>
                ) : null}
              </div>

              <Button
                variant="ghost"
                type="button"
                onClick={() => alert("UI only: Filters can be connected later.")}
              >
                Filters
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Showing <span className="font-semibold">{filteredJobs.length}</span>{" "}
            jobs
          </p>
          <span className="rounded-full bg-black/5 px-3 py-1.5 text-xs text-slate-600 ring-1 ring-black/10 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10">
            Tip: click “View Details”
          </span>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="rounded-2xl border border-black/10 bg-black/5 p-8 text-center dark:border-white/10 dark:bg-white/5">
            <p className="text-sm text-slate-700 dark:text-slate-200">
              No jobs found.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Try a different keyword.
            </p>
          </div>
        ) : (
          <JobList jobs={filteredJobs} onView={openDetails} />
        )}
      </main>

      {/* Details Modal */}
      <JobDetailsModal
        open={!!selected}
        job={selected}
        onClose={closeDetails}
        onApply={applyJob}
      />

      {/* Success state */}
      <Toast
        open={toastOpen}
        message="Application submitted successfully"
        onClose={() => setToastOpen(false)}
      />

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Frontend Intern Task • React + Tailwind • Dummy data only
      </footer>
    </div>
  );
}
