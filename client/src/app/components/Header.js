import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { routes } from "@/app/data/site";
import { MenuDropdown } from "./MenuDropdown";
import { DASHBOARDS, useAuth } from "./Providers";
import { LinkButton } from "./ui";

import logo from "../../../public/assets/logo.jpg";

export default function Header() {
  const pathName = usePathname();
  const { user, isLoading } = useAuth();
  const [menuOpened, setMenuOpened] = useState(false);

  const handleMenu = () => {
    setMenuOpened(!menuOpened);
  };

  return (
    <>
      <DisplayWrapper>
        <HomeRoute href="/">
          <Logo src={logo} alt="Vision Hire Solutions" quality={100} />
        </HomeRoute>
        <Routes>
          {routes.map((route) => (
            <Route
              key={route.path}
              href={route.path}
              className={pathName === route.path ? "active" : ""}
            >
              {route.label}
            </Route>
          ))}
          <SearchBtn href="/jobs" aria-label="Search jobs">
            <i className="bi bi-search"></i>
          </SearchBtn>
          {!isLoading && (
            <LinkButton href={user ? DASHBOARDS[user.role] : "/login"}>
              {user ? "Dashboard" : "Log in"}
            </LinkButton>
          )}
        </Routes>
        <Hamburger
          aria-label="Menu"
          aria-expanded={menuOpened}
          onClick={handleMenu}
        >
          {menuOpened ? (
            <i className="bi bi-caret-right-fill"></i>
          ) : (
            <i className="bi bi-list"></i>
          )}
        </Hamburger>
      </DisplayWrapper>
      <MenuDropdown menuOpened={menuOpened} setMenuOpened={setMenuOpened} />
    </>
  );
}

const DisplayWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
`;

const HomeRoute = styled(Link)`
  width: auto;
  height: 60px;

  @media (max-width: 375px) {
    height: 50px;
  }
`;

const Logo = styled(Image)`
  width: auto;
  height: 60px;

  @media (max-width: 375px) {
    height: 50px;
  }
`;

const Routes = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Route = styled(Link)`
  font-size: 18px;
  font-weight: 600;

  &:hover {
    color: #6598f3;
  }
  &.active {
    color: #6598f3;
  }
`;

const SearchBtn = styled(Link)`
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  background-color: black;
  font-size: 20px;
  border-radius: 50%;
  cursor: pointer;

  &:hover {
    background-color: #6598f3;
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
  }
`;

const Hamburger = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: initial;
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    background-color: black;
    font-size: 20px;
    border-radius: 50%;
    cursor: pointer;

    &:hover {
      background-color: #6598f3;
    }
    &:focus {
      background-color: black;
    }
  }

  @media (max-width: 375px) {
    width: 40px;
    height: 40px;
  }
`;
