"use client";

import { Item, ListPage, LongText } from "@/app/components/ListPage";
import { Badge, Button } from "@/app/components/ui";
import { formatDate, formatSalary } from "@/app/lib/jobs";

const FILTERS = [
  { value: "pending", label: "Waiting" },
  { value: "published", label: "Live" },
  { value: "rejected", label: "Not approved" },
  { value: "closed", label: "Closed" },
  { value: "", label: "All" },
];

export default function AdminJobsPage() {
  return (
    <ListPage
      title="Jobs"
      path="/admin/jobs"
      filters={FILTERS}
      initialFilter="pending"
      searchLabel="Job title"
      empty={{ title: "No jobs here" }}
      renderItem={(job, act) => {
        const set = (status, message) => () =>
          act("PATCH", `/admin/jobs/${job._id}`, { status }, message);
        const isOpen = job.status !== "closed";
        return (
          <Item
            title={job.title}
            lines={[
              `${job.company.name}, ${job.location}, ${job.type}, ${formatSalary(job.salary)}`,
              `Added on ${formatDate(job.createdAt)}`,
              job.company.status !== "approved" &&
                "Its company isn't approved, so this job stays hidden until it is.",
            ]}
            badge={<Badge status={job.status} />}
            actions={
              <>
                {isOpen && job.status !== "published" && (
                  <Button onClick={set("published", "Job approved")}>
                    Approve
                  </Button>
                )}
                {isOpen && job.status !== "rejected" && (
                  <Button
                    $kind="plain"
                    onClick={set("rejected", "Job rejected")}
                  >
                    Reject
                  </Button>
                )}
              </>
            }
          >
            <details>
              <summary>Full text</summary>
              <LongText>
                {[
                  job.overview,
                  job.responsibilities.length > 0 &&
                    `Responsibilities:\n${job.responsibilities.join("\n")}`,
                  job.qualifications.length > 0 &&
                    `Qualifications:\n${job.qualifications.join("\n")}`,
                  job.tags.length > 0 && `Tags: ${job.tags.join(", ")}`,
                ]
                  .filter(Boolean)
                  .join("\n\n")}
              </LongText>
            </details>
          </Item>
        );
      }}
    />
  );
}
