"use client";

import Link from "next/link";
import styled from "styled-components";
import { JobCard } from "@/app/components/JobCard";
import { FeatherEye } from "@/app/components/Logo";
import { SearchForm } from "@/app/components/SearchForm";
import {
  Container,
  LinkButton,
  SectionTitle,
  TextLink,
} from "@/app/components/ui";
import { company, fields } from "@/app/data/site";
import { formatSalary } from "@/app/lib/jobs";

const steps = [
  {
    title: "Search",
    text: "Look by job title, skill, company or city. No account needed.",
  },
  {
    title: "Apply once you're ready",
    text: "Add your resume one time, then apply to any job in a minute.",
  },
  {
    title: "Follow your application",
    text: "See when a company shortlists you or invites you to an interview.",
  },
];

export default function HomeContent({ newest, popular }) {
  return (
    <>
      <Hero>
        <HeroGrid>
          <div>
            <h1>{company.tagline}</h1>
            <p>
              Jobs from approved companies across India, with the salary shown
              on every one.
            </p>
            <SearchForm />
          </div>
          <Feather>
            <FeatherEye />
            {newest.length > 0 && (
              <NewJobs>
                <h2>Just added</h2>
                {newest.map((job) => (
                  <Link key={job._id} href={`/job/${job._id}`}>
                    <b>{job.title}</b>
                    <span>
                      {job.location} · {formatSalary(job.salary)}
                    </span>
                  </Link>
                ))}
              </NewJobs>
            )}
          </Feather>
        </HeroGrid>
      </Hero>

      <Section>
        <SectionTitle>What do you do?</SectionTitle>
        <Fields>
          {fields.map((field) => (
            <Link key={field.label} href={`/jobs?q=${field.search}`}>
              <i className={`bi ${field.icon}`}></i> {field.label}
            </Link>
          ))}
        </Fields>
      </Section>

      {popular.length > 0 && (
        <Section>
          <SectionTop>
            <SectionTitle>Popular jobs</SectionTitle>
            <TextLink href="/jobs">See all jobs</TextLink>
          </SectionTop>
          <Jobs>
            {popular.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </Jobs>
        </Section>
      )}

      <Section>
        <SectionTitle>How it works</SectionTitle>
        <Steps>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </Steps>
      </Section>

      <Section>
        <Hiring>
          <div>
            <SectionTitle>Hiring?</SectionTitle>
            <p>
              Post a job, read applications and resumes, and keep every
              applicant updated from one page.
            </p>
          </div>
          <LinkButton href="/register?role=company">
            Create a company account
          </LinkButton>
        </Hiring>
      </Section>
    </>
  );
}

const Hero = styled.section`
  overflow: hidden;
  color: white;
  background: var(--peacock);
`;

const HeroGrid = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(32px, 5vw, 80px);
  min-height: 580px;
  padding-top: 56px;
  padding-bottom: 56px;

  h1 {
    font-size: clamp(46px, 6.6vw, 88px);
    line-height: 0.95;
    letter-spacing: -0.03em;
  }
  h1 + p {
    max-width: 46ch;
    margin: 22px 0 30px;
    font-size: clamp(18px, 1.5vw, 20px);
    color: #d5e6e2;
  }

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }
`;

/* The logo's feather, large enough to run off the edge, with jobs over its eye */
const Feather = styled.div`
  position: relative;
  display: grid;
  align-items: center;

  > svg {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 760px;
    max-width: none;
    transform: translate(-46%, -60%);
  }

  @media (max-width: 960px) {
    > svg {
      display: none;
    }
  }
`;

const NewJobs = styled.div`
  position: relative;
  padding: 20px 22px 10px;
  color: var(--ink);
  background: white;
  border-radius: var(--radius);

  h2 {
    font-size: 22px;
    margin-bottom: 6px;
  }
  a {
    display: block;
    padding: 12px 0;
    border-top: 1px solid var(--line);
  }
  a:hover b {
    color: var(--teal);
  }
  b {
    display: block;
    font-size: 18px;
    line-height: 1.3;
  }
  span {
    font-size: 16px;
    color: var(--soft);
  }
`;

const Section = styled(Container).attrs({ as: "section" })`
  margin-top: clamp(56px, 7vw, 96px);

  &:last-child {
    margin-bottom: clamp(56px, 7vw, 96px);
  }
`;

const SectionTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
`;

const Fields = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 28px;

  a {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px;
    font-size: 18px;
    font-weight: 600;
    background: var(--mist);
    border-radius: var(--radius);
    transition: background-color 0.15s;
  }
  a:hover {
    background: var(--marigold);
  }
  i {
    font-size: 22px;
  }

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 500px) {
    a {
      padding: 14px;
      gap: 10px;
      font-size: 16px;
    }
  }
`;

const Jobs = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: 16px;
  margin-top: 28px;
`;

const Steps = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin-top: 28px;
  counter-reset: step;

  li {
    counter-increment: step;
    padding-top: 18px;
    border-top: 3px solid var(--peacock);
  }
  h3 {
    font-size: 25px;
  }
  h3::before {
    content: counter(step) ". ";
    color: var(--teal);
  }
  p {
    margin-top: 8px;
    max-width: 38ch;
    color: var(--soft);
  }

  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
`;

const Hiring = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px 48px;
  padding: clamp(28px, 5vw, 56px);
  background: var(--marigold);
  border-radius: var(--radius);

  p {
    max-width: 48ch;
    margin-top: 10px;
    font-size: 18px;
  }
`;
