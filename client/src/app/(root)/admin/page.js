"use client";

import Link from "next/link";
import styled from "styled-components";
import { PasswordForm } from "@/app/components/PasswordForm";
import { CardTitle, ErrorText, PageTitle } from "@/app/components/ui";
import { useApi } from "@/app/lib/useApi";

const TO_DO = [
  {
    key: "pendingCompanies",
    label: "Companies to check",
    href: "/admin/companies",
  },
  { key: "pendingJobs", label: "Jobs to check", href: "/admin/jobs" },
  { key: "newMessages", label: "New messages", href: "/admin/messages" },
];

const TOTALS = [
  { key: "publishedJobs", label: "Live jobs" },
  { key: "applications", label: "Applications" },
  { key: "companies", label: "Companies" },
  { key: "seekers", label: "Job seekers" },
];

export default function AdminPage() {
  const { data, error } = useApi("/admin/stats");
  const show = (key) => (data ? data[key].toLocaleString("en-IN") : "–");
  return (
    <>
      <PageTitle>Overview</PageTitle>
      {error && <ErrorText>{error.message}</ErrorText>}
      <CardTitle>Waiting for you</CardTitle>
      <Tasks>
        {TO_DO.map(({ key, label, href }) => (
          <Link key={key} href={href} data-active={data?.[key] > 0}>
            <b>{show(key)}</b> {label}
          </Link>
        ))}
      </Tasks>
      <CardTitle>The portal so far</CardTitle>
      <Totals>
        {TOTALS.map(({ key, label }) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{show(key)}</dd>
          </div>
        ))}
      </Totals>
      <PasswordForm />
    </>
  );
}

const Tasks = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 12px;

  a {
    padding: 18px 20px;
    font-weight: 600;
    background: var(--mist);
    border-radius: var(--radius);
  }
  a[data-active="true"] {
    background: var(--marigold);
  }
  a:hover {
    box-shadow: inset 0 0 0 2px var(--peacock);
  }
  b {
    display: block;
    font-family: var(--heading);
    font-size: 40px;
    line-height: 1.1;
  }
`;

const Totals = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
  padding: 18px 0;
  border-block: 1px solid var(--line);

  dt {
    color: var(--soft);
  }
  dd {
    font-family: var(--heading);
    font-size: 28px;
    font-weight: 700;
    line-height: 1.2;
  }
`;
