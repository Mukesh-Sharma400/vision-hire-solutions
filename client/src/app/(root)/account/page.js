"use client";

import { Item, ListPage } from "@/app/components/ListPage";
import { StatusSteps } from "@/app/components/StatusSteps";
import { ConfirmButton, LinkButton, TextLink } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const canWithdraw = ["applied", "shortlisted", "interview"];

export default function ApplicationsPage() {
  return (
    <ListPage
      title="My applications"
      path="/seeker/applications"
      empty={{
        title: "No applications yet",
        text: "When you apply for a job, you can follow it here.",
        children: <LinkButton href="/jobs">Find jobs</LinkButton>,
      }}
      renderItem={(application, act) => {
        const { job, company } = application;
        const isLive = job.status === "published";
        return (
          <Item
            title={
              isLive ? (
                <TextLink href={`/job/${job._id}`}>{job.title}</TextLink>
              ) : (
                job.title
              )
            }
            lines={[
              `${company.name}, ${job.location}`,
              `Applied on ${formatDate(application.createdAt)}`,
              !isLive && "This job is no longer open.",
            ]}
            actions={
              canWithdraw.includes(application.status) && (
                <ConfirmButton
                  label="Withdraw"
                  question="Withdraw? You can't apply for this job again."
                  onConfirm={() =>
                    act(
                      "POST",
                      `/seeker/applications/${application._id}/withdraw`,
                      undefined,
                      "Application withdrawn",
                    )
                  }
                />
              )
            }
            footer={<StatusSteps status={application.status} />}
          />
        );
      }}
    />
  );
}
