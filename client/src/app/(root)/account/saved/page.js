"use client";

import { JobRow } from "@/app/components/JobCard";
import { Card, ErrorText, PageTitle, SoftText } from "@/app/components/ui";
import { useApi } from "@/app/lib/useApi";

export default function SavedJobsPage() {
  const { data, error } = useApi("/seeker/saved");
  return (
    <>
      <PageTitle>Saved jobs</PageTitle>
      {error && <ErrorText>{error.message}</ErrorText>}
      {!data && !error && <SoftText>Loading...</SoftText>}
      {data?.items.length === 0 && (
        <Card>
          <SoftText>Jobs you save appear here while they are open.</SoftText>
        </Card>
      )}
      {data?.items.map((job) => (
        <JobRow key={job._id} job={job} />
      ))}
    </>
  );
}
