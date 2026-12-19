"use client";

import { Item, ListPage } from "@/app/components/ListPage";
import {
  Badge,
  Button,
  LinkButton,
  Notice,
  PillRow,
  TextLink,
} from "@/app/components/ui";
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
          {notice}{" "}
          <TextLink href="/company/profile">See company details</TextLink>
        </Notice>
      )}
      <ListPage
        title="Jobs and applicants"
        action={<LinkButton href="/company/jobs/new">Post a job</LinkButton>}
        path="/company/jobs"
        empty={{
          title: "No jobs yet",
          text: "Post your first job. We check it before it goes live.",
          children: (
            <LinkButton href="/company/jobs/new">Post a job</LinkButton>
          ),
        }}
        renderItem={(job, act) => {
          const isClosed = job.status === "closed";
          return (
            <Item
              title={
                job.status === "published" ? (
                  <TextLink href={`/job/${job._id}`}>{job.title}</TextLink>
                ) : (
                  job.title
                )
              }
              lines={[
                `${job.location}, ${job.type}`,
                `Added on ${formatDate(job.createdAt)}, ${job.views} ${job.views === 1 ? "view" : "views"}`,
              ]}
              badge={<Badge status={job.status} />}
              footer={
                <PillRow>
                  <LinkButton href={`/company/jobs/${job._id}/applications`}>
                    Applicants ({job.applications})
                  </LinkButton>
                  <LinkButton
                    href={`/company/jobs/${job._id}/edit`}
                    $kind="plain"
                  >
                    Edit
                  </LinkButton>
                  {(isClosed || job.status === "published") && (
                    <Button
                      $kind="plain"
                      onClick={() =>
                        act(
                          "PATCH",
                          `/company/jobs/${job._id}/open`,
                          { isOpen: isClosed },
                          isClosed ? "Job reopened" : "Job closed",
                        )
                      }
                    >
                      {isClosed ? "Reopen" : "Close"}
                    </Button>
                  )}
                </PillRow>
              }
            />
          );
        }}
      />
    </>
  );
}
