"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import styled from "styled-components";
import { dashboards } from "@/app/data/site";
import { homeOf, useAuth } from "./Providers";
import { Container, SoftText } from "./ui";

// The frame around every logged-in page. It only decides what to show: the API
// checks each request itself.
export const Dashboard = ({ role, children }) => {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathName = usePathname();
  const isAllowed = user?.role === role;
  // Pages inside another, such as a job's applicants, belong to the first one
  const tabs = dashboards[role];
  const current = tabs.find((tab) => tab.path === pathName) ?? tabs[0];

  useEffect(() => {
    if (isLoading || isAllowed) return;
    router.replace(
      user ? homeOf(user) : `/login?next=${encodeURIComponent(pathName)}`,
    );
  }, [isLoading, isAllowed, user, router, pathName]);

  if (!isAllowed) return <Loading>Loading...</Loading>;

  return (
    <Wrapper>
      <Side aria-label="My pages">
        {tabs.map((tab) => (
          <Link
            key={tab.path}
            href={tab.path}
            aria-current={
              tab === current
                ? tab.path === pathName
                  ? "page"
                  : "true"
                : undefined
            }
          >
            <i className={`bi ${tab.icon}`}></i> {tab.label}
          </Link>
        ))}
      </Side>
      <Content>{children}</Content>
    </Wrapper>
  );
};

const Loading = styled(SoftText)`
  min-height: 60vh;
  padding: 80px 0;
  text-align: center;
`;

const Wrapper = styled(Container)`
  display: grid;
  grid-template-columns: 235px minmax(0, 1fr);
  align-items: start;
  gap: clamp(24px, 4vw, 56px);
  min-height: 70vh;
  padding-top: 40px;
  padding-bottom: 88px;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 16px;
  }
`;

const Side = styled.nav`
  position: sticky;
  top: 94px;
  display: grid;
  gap: 4px;

  a {
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 11px 14px;
    font-weight: 600;
    line-height: 1.3;
    border-radius: var(--radius-small);
  }
  a:hover {
    background: var(--mist);
  }
  a[aria-current] {
    color: white;
    background: var(--peacock);
  }

  /* On phones, every page stays visible instead of hiding behind a scroll */
  @media (max-width: 900px) {
    position: static;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding-bottom: 14px;
    border-bottom: 1px solid var(--line);

    a {
      flex-direction: column;
      gap: 4px;
      padding: 9px 4px;
      font-size: 15px;
      text-align: center;
    }
  }
`;

const Content = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`;
