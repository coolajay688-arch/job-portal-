import React from "react";
import JobCard from "./JobCard.jsx";

export default function JobList({ jobs, onView }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onView={onView} />
      ))}
    </div>
  );
}
