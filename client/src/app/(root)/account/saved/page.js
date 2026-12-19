"use client";

import { JobCard } from "@/app/components/JobCard";
import { useAuth } from "@/app/components/Providers";
import {
  Empty,
  ErrorText,
  LinkButton,
  PageTitle,
  SoftText,
} from "@/app/components/ui";
import { useApi } from "@/app/lib/useApi";

export default function SavedJobsPage() {
  const { user } = useAuth();
  const { data, error } = useApi("/seeker/saved");
  // A job leaves the page as soon as it is no longer saved
  const jobs = data?.items.filter((job) => user.savedJobs.includes(job._id));
  return (
    <>
      <PageTitle>Saved jobs</PageTitle>
      {error && <ErrorText>{error.message}</ErrorText>}
      {!data && !error && <SoftText>Loading...</SoftText>}
      {jobs?.length === 0 && (
        <Empty
          title="No saved jobs"
          text="Use the bookmark on a job to keep it here while it is open."
        >
          <LinkButton href="/jobs">Find jobs</LinkButton>
        </Empty>
      )}
      {jobs?.map((job) => (
        <div key={job._id}>
          <JobCard job={job} />
        </div>
      ))}
    </>
  );
}
