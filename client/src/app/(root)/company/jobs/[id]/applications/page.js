"use client";

import { useParams } from "next/navigation";
import { Item, ListPage, LongText, ResumeLink, TextLink } from "@/app/components/ListPage";
import { Badge, Select } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const CHOICES = [
  { value: "shortlisted", label: "Shortlisted" },
  { value: "interview", label: "Interview" },
  { value: "hired", label: "Hired" },
  { value: "rejected", label: "Rejected" },
];

export default function ApplicantsPage() {
  const { id } = useParams();
  return (
    <ListPage
      title={(data) => (data ? `Applicants for ${data.job.title}` : "Applicants")}
      path={`/company/jobs/${id}/applications`}
      empty="Nobody has applied yet."
      renderItem={(application, act) => {
        const { seeker } = application;
        return (
          <Item
            title={seeker.name}
            lines={[
              [seeker.headline, seeker.location].filter(Boolean).join(" / "),
              seeker.skills.join(", "),
              `Applied on ${formatDate(application.createdAt)}`,
            ]}
            badge={<Badge status={application.status} />}
            actions={
              <Select
                aria-label={`Change status for ${seeker.name}`}
                value=""
                style={{ width: "auto" }}
                onChange={(event) =>
                  act(
                    "PATCH",
                    `/company/applications/${application._id}`,
                    { status: event.target.value },
                    "Status updated. The applicant can see it."
                  )
                }
              >
                <option value="" disabled>
                  Change status
                </option>
                {CHOICES.filter(({ value }) => value !== application.status).map(
                  ({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  )
                )}
              </Select>
            }
          >
            <p className="d-flex flex-wrap gap-3 pt-2">
              <TextLink href={`mailto:${seeker.email}`}>{seeker.email}</TextLink>
              {seeker.phone && (
                <TextLink href={`tel:${seeker.phone}`}>{seeker.phone}</TextLink>
              )}
              <ResumeLink resume={application.resume} />
            </p>
            {application.coverLetter && (
              <LongText>{application.coverLetter}</LongText>
            )}
          </Item>
        );
      }}
    />
  );
}
