"use client";

import styled from "styled-components";
import { ApplyPanel } from "@/app/components/ApplyPanel";
import { JobCard, JobFacts, Tags } from "@/app/components/JobCard";
import {
  Card,
  CardTitle,
  Container,
  PageTitle,
  SectionTitle,
  SoftText,
  TextLink,
} from "@/app/components/ui";
import { formatSalary } from "@/app/lib/jobs";

const Points = ({ heading, points }) =>
  points.length > 0 && (
    <section>
      <h2>{heading}</h2>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );

export default function JobContent({ job, related }) {
  const { company } = job;
  const companyFacts = [company.industry, company.location].filter(Boolean);
  return (
    <>
      <Top>
        <Container>
          <TextLink href="/jobs">All jobs</TextLink>
          <PageTitle>{job.title}</PageTitle>
          <p>{company.name}</p>
          <JobFacts job={job} />
        </Container>
      </Top>
      <Layout>
        <Side>
          <Card>
            <Salary>{formatSalary(job.salary)}</Salary>
            <SoftText>Average salary</SoftText>
            <ApplyPanel key={job._id} jobId={job._id} />
          </Card>
        </Side>
        <Details>
          <section>
            <h2>About this job</h2>
            <p>{job.overview}</p>
          </section>
          <Points heading="What you'll do" points={job.responsibilities} />
          <Points heading="What you'll need" points={job.qualifications} />
          {job.tags.length > 0 && (
            <section>
              <h2>Skills</h2>
              <Tags tags={job.tags} />
            </section>
          )}
          <Card>
            <CardTitle>{company.name}</CardTitle>
            {companyFacts.length > 0 && (
              <SoftText>{companyFacts.join(", ")}</SoftText>
            )}
            {company.about && <p>{company.about}</p>}
            {company.website && (
              <TextLink
                href={company.website}
                target="_blank"
                rel="noreferrer nofollow"
              >
                Visit website
              </TextLink>
            )}
          </Card>
        </Details>
      </Layout>
      {related.length > 0 && (
        <Related>
          <SectionTitle>Similar jobs</SectionTitle>
          <div>
            {related.map((other) => (
              <JobCard key={other._id} job={other} />
            ))}
          </div>
        </Related>
      )}
    </>
  );
}

const Top = styled.section`
  padding: 28px 0 36px;
  background: var(--mist);

  h1 {
    margin-top: 16px;
  }
  h1 + p {
    margin: 6px 0 10px;
    font-size: 20px;
    font-weight: 600;
  }
`;

const Layout = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
  gap: clamp(28px, 5vw, 72px);
  padding-top: 40px;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 20px;
  }
`;

/* Before the details in reading order, so on phones it comes first */
const Side = styled.aside`
  grid-column: 2;
  position: sticky;
  top: 94px;

  @media (max-width: 960px) {
    grid-column: 1;
    position: static;
  }
`;

const Salary = styled.p`
  font-family: var(--heading);
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
`;

const Details = styled.div`
  grid-column: 1;
  grid-row: 1;
  display: grid;
  gap: 36px;
  max-width: 70ch;
  overflow-wrap: anywhere;

  h2 {
    font-size: 27px;
  }
  section > h2 {
    margin-bottom: 10px;
  }
  p {
    white-space: pre-line;
  }
  section > ul:not([aria-label]) {
    padding-left: 22px;
    list-style: disc;

    li {
      padding: 4px 0 4px 4px;
    }
    li::marker {
      color: var(--teal);
    }
  }
  h2 ~ p,
  h2 ~ a {
    display: block;
    margin-top: 8px;
  }

  @media (max-width: 960px) {
    grid-row: auto;
  }
`;

const Related = styled(Container).attrs({ as: "section" })`
  padding-top: 72px;
  padding-bottom: 88px;

  > div {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
    gap: 16px;
    margin-top: 24px;
  }
`;
