"use client";

import Link from "next/link";
import styled from "styled-components";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DASHBOARDS, useAuth, useToast } from "./Providers";
import { Button, SoftText } from "./ui";

// The frame around every logged-in page. It only decides what to show: the API
// checks each request itself.
export const Dashboard = ({ role, tabs, children }) => {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathName = usePathname();
  const showToast = useToast();
  const isAllowed = user?.role === role;

  useEffect(() => {
    if (isLoading || isAllowed) return;
    router.replace(
      user ? DASHBOARDS[user.role] : `/login?next=${encodeURIComponent(pathName)}`
    );
  }, [isLoading, isAllowed, user, router, pathName]);

  if (!isAllowed) return <Loading>Loading...</Loading>;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      showToast(error.message);
    }
  };

  return (
    <Wrapper>
      <Side aria-label="Dashboard">
        <UserName>{user.name}</UserName>
        {tabs.map((tab) => (
          <Tab
            key={tab.path}
            href={tab.path}
            aria-current={pathName === tab.path ? "page" : undefined}
          >
            <i className={`bi ${tab.icon}`}></i> {tab.label}
          </Tab>
        ))}
        <Button $light onClick={handleLogout}>
          Log out
        </Button>
      </Side>
      <Content>{children}</Content>
    </Wrapper>
  );
};

const Loading = styled(SoftText)`
  min-height: 50vh;
  padding: 4rem 0;
  text-align: center;
`;

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  align-items: start;
  gap: 2rem;
  min-height: 60vh;
  margin: 1.5rem 0 4rem;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Side = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;

  @media (max-width: 900px) {
    flex-direction: row;
    align-items: center;
    overflow-x: auto;
    padding-bottom: 8px;

    > * {
      flex-shrink: 0;
    }
  }
`;

const UserName = styled.p`
  font-weight: 700;
  padding: 0 14px 8px;
  overflow-wrap: anywhere;

  @media (max-width: 900px) {
    display: none;
  }
`;

const Tab = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  font-weight: 600;
  border-radius: 12px;

  &:hover {
    background: #f5f5fa;
  }
  &[aria-current="page"] {
    color: white;
    background: black;
  }
`;

const Content = styled.main`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;
