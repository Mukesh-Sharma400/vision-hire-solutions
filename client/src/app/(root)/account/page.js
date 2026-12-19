"use client";

import Link from "next/link";
import { Item, ListPage } from "@/app/components/ListPage";
import { Badge, Button, LinkButton } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const canWithdraw = ["applied", "shortlisted", "interview"];

export default function ApplicationsPage() {
  return (
    <ListPage
      title="My applications"
      action={<LinkButton href="/jobs">Find jobs</LinkButton>}
      path="/seeker/applications"
      empty="You haven't applied for any jobs yet."
      renderItem={(application, act) => {
        const { job, company } = application;
        return (
          <Item
            title={
              job.status === "published" ? (
                <Link href={`/job/${job._id}`}>{job.title}</Link>
              ) : (
                job.title
              )
            }
            lines={[
              `${company.name} / ${job.location} / ${job.type}`,
              `Applied on ${formatDate(application.createdAt)}`,
              job.status !== "published" && "This job is no longer open.",
            ]}
            badge={<Badge status={application.status} />}
            actions={
              canWithdraw.includes(application.status) && (
                <Button
                  $light
                  onClick={() => {
                    if (
                      window.confirm(
                        "Withdraw this application? You can't apply for this job again."
                      )
                    ) {
                      act(
                        "POST",
                        `/seeker/applications/${application._id}/withdraw`,
                        undefined,
                        "Application withdrawn"
                      );
                    }
                  }}
                >
                  Withdraw
                </Button>
              )
            }
          />
        );
      }}
    />
  );
}
