"use client";

import { Item, ListPage, LongText, TextLink } from "@/app/components/ListPage";
import { Badge, Button } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const FILTERS = [
  { value: "pending", label: "Waiting" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "", label: "All" },
];

export default function AdminCompaniesPage() {
  return (
    <ListPage
      title="Companies"
      path="/admin/companies"
      filters={FILTERS}
      initialFilter="pending"
      searchLabel="Company name"
      empty="No companies here."
      renderItem={(company, act) => {
        const set = (status, message) => () =>
          act("PATCH", `/admin/companies/${company._id}`, { status }, message);
        return (
          <Item
            title={company.name}
            lines={[
              [company.industry, company.location].filter(Boolean).join(" / "),
              company.owner && `${company.owner.name} / ${company.owner.email}`,
              `Joined on ${formatDate(company.createdAt)}`,
            ]}
            badge={
              <>
                {company.owner?.isBlocked && <Badge status="blocked" />}
                <Badge status={company.status} />
              </>
            }
            actions={
              <>
                {company.status !== "approved" && (
                  <Button onClick={set("approved", "Company approved")}>Approve</Button>
                )}
                {company.status !== "rejected" && (
                  <Button $light onClick={set("rejected", "Company rejected. Its jobs are hidden.")}>
                    Reject
                  </Button>
                )}
              </>
            }
          >
            {company.website && (
              <TextLink href={company.website} target="_blank" rel="noreferrer">
                {company.website}
              </TextLink>
            )}
            {company.about && <LongText>{company.about}</LongText>}
          </Item>
        );
      }}
    />
  );
}
