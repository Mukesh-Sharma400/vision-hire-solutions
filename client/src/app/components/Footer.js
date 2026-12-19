"use client";

import Link from "next/link";
import styled from "styled-components";
import { company, developer, routes, socialLinks } from "@/app/data/site";
import { Logo } from "./Logo";
import { Container } from "./ui";

export default function Footer() {
  return (
    <Wrapper>
      <Top>
        <div>
          <Logo />
          <p>{company.tagline}</p>
        </div>
        <nav aria-label="Footer">
          {routes.map((route) => (
            <Link key={route.path} href={route.path}>
              {route.label}
            </Link>
          ))}
          <Link href="/register?role=company">Post a job</Link>
        </nav>
        <div>
          <a href={`tel:${company.phone}`}>{company.phoneLabel}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <Social>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
              >
                <i className={`bi ${link.icon}`}></i>
              </a>
            ))}
          </Social>
        </div>
      </Top>
      <Bottom>
        <p>
          © {new Date().getFullYear()} {company.name}
        </p>
        <p>
          Designed and developed by{" "}
          <a href={developer.url} target="_blank">
            {developer.name}
          </a>
        </p>
      </Bottom>
    </Wrapper>
  );
}

const Wrapper = styled.footer`
  color: white;
  background: var(--peacock-deep);

  a:hover {
    color: var(--marigold);
  }
`;

const Top = styled(Container)`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 36px 60px;
  padding-top: 56px;
  padding-bottom: 44px;

  > div > p {
    margin-top: 16px;
  }
  > nav,
  > :last-child {
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-weight: 600;
  }
`;

const Social = styled.div`
  display: flex;
  gap: 8px;
  margin: 4px 0 0 -10px;

  a {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    font-size: 20px;
  }
`;

const Bottom = styled(Container)`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 30px;
  padding-top: 18px;
  padding-bottom: 24px;
  font-size: 15px;
  color: #c2d6d1;

  a {
    font-weight: 600;
    color: white;
  }
`;
