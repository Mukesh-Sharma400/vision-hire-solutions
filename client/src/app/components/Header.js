"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { company, dashboards, routes } from "@/app/data/site";
import { Logo } from "./Logo";
import { useAuth, useToast } from "./Providers";
import { Container, LinkButton } from "./ui";

export default function Header() {
  const pathName = usePathname();
  const router = useRouter();
  const showToast = useToast();
  const { user, isLoading, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef(null);

  useEffect(() => setIsOpen(false), [pathName]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event) => {
      if (!menu.current.contains(event.target)) setIsOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    setIsOpen(false);
    try {
      await logout();
      router.push("/");
    } catch (error) {
      showToast(error.message);
    }
  };

  const link = (route) => (
    <NavLink
      key={route.path}
      href={route.path}
      aria-current={pathName === route.path ? "page" : undefined}
      onClick={() => setIsOpen(false)}
    >
      {route.icon && <i className={`bi ${route.icon}`}></i>}
      {route.label}
    </NavLink>
  );

  return (
    <Wrapper>
      <Bar>
        <Link href="/" aria-label={`${company.name}, home page`}>
          <Logo />
        </Link>
        <Wide as="nav" aria-label="Main">
          {routes.map(link)}
        </Wide>
        <Account ref={menu}>
          {!isLoading && !user && (
            <Wide>
              <NavLink href="/login">Log in</NavLink>
              <LinkButton href="/register">Sign up</LinkButton>
            </Wide>
          )}
          <MenuButton
            type="button"
            $always={Boolean(user)}
            aria-expanded={isOpen}
            aria-controls="menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {user ? (
              <>
                <Initial>{user.name[0].toUpperCase()}</Initial>
                <span>{user.name.split(" ")[0]}</span>
                <i
                  className={`bi ${isOpen ? "bi-chevron-up" : "bi-chevron-down"}`}
                ></i>
              </>
            ) : (
              <>
                <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`}></i> Menu
              </>
            )}
          </MenuButton>
          {isOpen && (
            <Menu id="menu" aria-label="Menu">
              {user && dashboards[user.role].map(link)}
              <Narrow $line={Boolean(user)}>{routes.map(link)}</Narrow>
              {user ? (
                <LogoutButton type="button" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right"></i> Log out
                </LogoutButton>
              ) : (
                <MenuActions>
                  <LinkButton
                    href="/login"
                    $kind="plain"
                    onClick={() => setIsOpen(false)}
                  >
                    Log in
                  </LinkButton>
                  <LinkButton href="/register" onClick={() => setIsOpen(false)}>
                    Sign up
                  </LinkButton>
                </MenuActions>
              )}
            </Menu>
          )}
        </Account>
      </Bar>
    </Wrapper>
  );
}

const Wrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: white;
  border-bottom: 1px solid var(--line);
`;

const Bar = styled(Container)`
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

const Wide = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 800px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  font-weight: 600;
  border-radius: var(--radius-small);

  &:hover,
  &[aria-current="page"] {
    background: var(--mist);
  }
  &[aria-current="page"] {
    color: var(--teal);
  }
`;

const Account = styled.div`
  position: relative;
  min-height: 46px;
`;

const MenuButton = styled.button`
  display: ${(props) => (props.$always ? "flex" : "none")};
  align-items: center;
  gap: 9px;
  height: 46px;
  padding: 0 12px;
  font-weight: 600;
  border: 1px solid var(--line);
  border-radius: var(--radius-small);

  &:hover {
    background: var(--mist);
  }
  span {
    max-width: 130px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 800px) {
    display: flex;
  }
`;

const Initial = styled.b`
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  font-size: 15px;
  line-height: 1;
  color: var(--ink);
  background: var(--marigold);
  border-radius: 50%;
`;

const Menu = styled.nav`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: min(290px, calc(100vw - 2 * var(--gutter)));
  max-height: calc(100vh - 90px);
  overflow-y: auto;
  padding: 10px;
  background: white;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: 0 14px 40px rgba(16, 35, 31, 0.16);
`;

const Narrow = styled.div`
  display: none;
  padding: 6px 0;
  margin-top: ${(props) => (props.$line ? "6px" : 0)};
  border-top: ${(props) => (props.$line ? "1px solid var(--line)" : 0)};

  @media (max-width: 800px) {
    display: block;
  }
`;

const LogoutButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
  padding: 12px 14px;
  font-weight: 600;
  border-top: 1px solid var(--line);

  &:hover {
    color: var(--danger);
  }
`;

const MenuActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding-top: 8px;

  > a {
    width: 100%;
  }
`;
