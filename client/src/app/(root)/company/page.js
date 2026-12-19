"use client";

import Link from "next/link";
import { Item, ListPage } from "@/app/components/ListPage";
import { Badge, Button, LinkButton, Notice } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";
import { useApi } from "@/app/lib/useApi";

const NOTICES = {
  pending:
    "Your company is waiting for approval. You can add jobs now, and they will appear on the site once your company and the jobs are approved.",
  rejected:
    "Your company was not approved, so its jobs are hidden. Correct its details and save them to be checked again.",
};

export default function CompanyJobsPage() {
  const { data } = useApi("/company");
  const notice = NOTICES[data?.company.status];
  return (
    <>
      {notice && (
        <Notice>
          {notice} <Link href="/company/profile">Company details</Link>
        </Notice>
      )}
      <ListPage
        title="Jobs"
        action={<LinkButton href="/company/jobs/new">Post a job</LinkButton>}
        path="/company/jobs"
        empty="You haven't posted any jobs yet."
        renderItem={(job, act) => {
          const isClosed = job.status === "closed";
          return (
            <Item
              title={job.title}
              lines={[
                `${job.location} / ${job.type}`,
                `Added on ${formatDate(job.createdAt)} / ${job.views} views`,
              ]}
              badge={<Badge status={job.status} />}
              actions={
                <>
                  <LinkButton href={`/company/jobs/${job._id}/applications`}>
                    Applicants ({job.applications})
                  </LinkButton>
                  <LinkButton href={`/company/jobs/${job._id}/edit`} $light>
                    Edit
                  </LinkButton>
                  {(isClosed || job.status === "published") && (
                    <Button
                      $light
                      onClick={() =>
                        act(
                          "PATCH",
                          `/company/jobs/${job._id}/open`,
                          { isOpen: isClosed },
                          isClosed ? "Job reopened" : "Job closed"
                        )
                      }
                    >
                      {isClosed ? "Reopen" : "Close"}
                    </Button>
                  )}
                </>
              }
            />
          );
        }}
      />
    </>
  );
}
