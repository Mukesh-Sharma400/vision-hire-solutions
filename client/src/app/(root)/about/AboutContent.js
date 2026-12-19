"use client";

import styled from "styled-components";
import { Container, LinkButton, PageTitle } from "@/app/components/ui";

const promises = [
  {
    title: "Companies are checked",
    text: "A person looks at every company and every job before it appears here.",
  },
  {
    title: "Salaries are shown",
    text: "Every job says what it pays, so you know before you apply.",
  },
  {
    title: "You hear what happened",
    text: "Companies update your application, and you see it on your account.",
  },
];

export default function AboutContent() {
  return (
    <>
      <Top>
        <Container>
          <PageTitle>We help people and companies find each other.</PageTitle>
          <p>
            Vision Hire Solutions is a job portal for India, based in Navi
            Mumbai. Looking for work should be clear from the first search to
            the final answer, and so should hiring.
          </p>
        </Container>
      </Top>
      <Promises>
        {promises.map((promise) => (
          <section key={promise.title}>
            <h2>{promise.title}</h2>
            <p>{promise.text}</p>
          </section>
        ))}
      </Promises>
      <Actions>
        <LinkButton href="/jobs">Find jobs</LinkButton>
        <LinkButton href="/register?role=company" $kind="plain">
          Post a job
        </LinkButton>
      </Actions>
    </>
  );
}

const Top = styled.section`
  padding: clamp(56px, 9vw, 120px) 0;
  color: white;
  background: var(--peacock);

  h1 {
    max-width: 16ch;
    font-size: clamp(42px, 6vw, 76px);
    line-height: 1;
  }
  p {
    max-width: 56ch;
    margin-top: 24px;
    font-size: clamp(18px, 1.6vw, 21px);
    color: #d5e6e2;
  }
`;

const Promises = styled(Container)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
  gap: 36px;
  padding-top: clamp(48px, 6vw, 80px);

  h2 {
    font-size: 27px;
  }
  p {
    margin-top: 8px;
    color: var(--soft);
  }
`;

const Actions = styled(Container)`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 40px;
  padding-bottom: 96px;
`;
