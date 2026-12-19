"use client";

import { useParams } from "next/navigation";
import {
  Item,
  Links,
  ListPage,
  LongText,
  ResumeLink,
} from "@/app/components/ListPage";
import { Badge, Pill, PillRow, TextLink } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const CHOICES = [
  { value: "shortlisted", label: "Shortlisted" },
  { value: "interview", label: "Interview" },
  { value: "hired", label: "Hired" },
  { value: "rejected", label: "Not selected" },
];

export default function ApplicantsPage() {
  const { id } = useParams();
  return (
    <>
      <TextLink href="/company">Back to jobs</TextLink>
      <ListPage
        title={(data) =>
          data ? `Applicants for ${data.job.title}` : "Applicants"
        }
        path={`/company/jobs/${id}/applications`}
        empty={{
          title: "No applicants yet",
          text: "People who apply for this job appear here, with their resumes.",
        }}
        renderItem={(application, act) => {
          const { seeker } = application;
          return (
            <Item
              title={seeker.name}
              lines={[
                [seeker.headline, seeker.location].filter(Boolean).join(", "),
                seeker.skills.join(", "),
                `Applied on ${formatDate(application.createdAt)}`,
              ]}
              badge={
                <Badge
                  status={application.status}
                  label={
                    application.status === "rejected"
                      ? "Not selected"
                      : undefined
                  }
                />
              }
              footer={
                <PillRow role="group" aria-label={`Status of ${seeker.name}`}>
                  <span>Move to</span>
                  {CHOICES.map(({ value, label }) => (
                    <Pill
                      key={value}
                      aria-pressed={value === application.status}
                      onClick={() =>
                        value !== application.status &&
                        act(
                          "PATCH",
                          `/company/applications/${application._id}`,
                          { status: value },
                          `${seeker.name} can now see: ${label}`,
                        )
                      }
                    >
                      {label}
                    </Pill>
                  ))}
                </PillRow>
              }
            >
              <Links>
                <TextLink href={`mailto:${seeker.email}`}>
                  {seeker.email}
                </TextLink>
                {seeker.phone && (
                  <TextLink href={`tel:${seeker.phone}`}>
                    {seeker.phone}
                  </TextLink>
                )}
                <ResumeLink resume={application.resume} />
              </Links>
              {application.coverLetter && (
                <LongText>{application.coverLetter}</LongText>
              )}
            </Item>
          );
        }}
      />
    </>
  );
}
