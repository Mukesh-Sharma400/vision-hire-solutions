import { cache } from "react";
import { notFound } from "next/navigation";
import JobContent from "./JobContent";
import { serverApi } from "@/app/lib/server-api";

// Shared by the metadata and the page, so a visit is counted once
const getJob = cache(async (id) => {
  const data = await serverApi(`/jobs/${encodeURIComponent(id)}`);
  if (!data) notFound();
  return data;
});

export async function generateMetadata({ params }) {
  const { job } = await getJob((await params).id);
  return {
    title: `${job.title} at ${job.company.name}`,
    description: job.overview.slice(0, 160),
  };
}

export default async function JobPage({ params }) {
  const { job, related } = await getJob((await params).id);
  return <JobContent job={job} related={related} />;
}
