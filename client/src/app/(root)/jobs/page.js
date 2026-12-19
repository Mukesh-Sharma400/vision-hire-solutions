import JobsContent from "./JobsContent";
import { serverApi } from "@/app/lib/server-api";

export const metadata = {
  title: "Find Jobs",
  description:
    "Search jobs across India by title, skill, company and location.",
};

const FILTERS = ["q", "location", "type", "minSalary", "sort", "page"];

export default async function JobsPage({ searchParams }) {
  const params = await searchParams;
  const filters = Object.fromEntries(
    FILTERS.filter(
      (name) => typeof params[name] === "string" && params[name],
    ).map((name) => [name, params[name]]),
  );
  const result = await serverApi(`/jobs?${new URLSearchParams(filters)}`);
  return <JobsContent filters={filters} result={result} />;
}
