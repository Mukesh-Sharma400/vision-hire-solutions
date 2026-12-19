"use client";

import { Item, ListPage, ResumeLink } from "@/app/components/ListPage";
import { Badge } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const FILTERS = [
  { value: "", label: "All" },
  { value: "applied", label: "Applied" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "interview", label: "Interview" },
  { value: "hired", label: "Hired" },
  { value: "rejected", label: "Rejected" },
  { value: "withdrawn", label: "Withdrawn" },
];

export default function AdminApplicationsPage() {
  return (
    <ListPage
      title="Applications"
      path="/admin/applications"
      filters={FILTERS}
      empty={{ title: "No applications here" }}
      renderItem={(application) => (
        <Item
          title={`${application.seeker.name} for ${application.job.title}`}
          lines={[
            `${application.company.name}, ${application.seeker.email}`,
            `Applied on ${formatDate(application.createdAt)}`,
          ]}
          badge={<Badge status={application.status} />}
        >
          <ResumeLink resume={application.resume} />
        </Item>
      )}
    />
  );
}
