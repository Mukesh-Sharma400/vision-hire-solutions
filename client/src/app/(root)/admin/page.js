"use client";

import Link from "next/link";
import styled from "styled-components";
import { PasswordForm } from "@/app/components/PasswordForm";
import { ErrorText, PageTitle } from "@/app/components/ui";
import { useApi } from "@/app/lib/useApi";

const STATS = [
  { key: "pendingCompanies", label: "Companies to approve", href: "/admin/companies" },
  { key: "pendingJobs", label: "Jobs to approve", href: "/admin/jobs" },
  { key: "newMessages", label: "New messages", href: "/admin/messages" },
  { key: "publishedJobs", label: "Published jobs", href: "/admin/jobs" },
  { key: "applications", label: "Applications", href: "/admin/applications" },
  { key: "companies", label: "Companies", href: "/admin/companies" },
  { key: "seekers", label: "Job seekers", href: "/admin/users" },
];

export default function AdminPage() {
  const { data, error } = useApi("/admin/stats");
  return (
    <>
      <PageTitle>Overview</PageTitle>
      {error && <ErrorText>{error.message}</ErrorText>}
      <Grid>
        {STATS.map(({ key, label, href }) => (
          <Stat key={key} href={href}>
            <b>{data ? data[key].toLocaleString("en-IN") : "–"}</b>
            {label}
          </Stat>
        ))}
      </Grid>
      <PasswordForm />
    </>
  );
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 1rem;
`;

const Stat = styled(Link)`
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  border-radius: 15px;
  background: #f5f5fa;

  b {
    font-size: 32px;
  }
  &:hover {
    background: #e6e6f0;
  }
`;
