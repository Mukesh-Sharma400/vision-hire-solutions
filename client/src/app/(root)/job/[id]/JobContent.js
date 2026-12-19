"use client";

import styled from "styled-components";
import { ApplyPanel } from "@/app/components/ApplyPanel";
import { JobCard, JobFacts, Tags } from "@/app/components/JobCard";
import { Card, PageTitle, SoftText } from "@/app/components/ui";

const Points = ({ heading, points }) =>
  points.length > 0 && (
    <>
      <h2>{heading}</h2>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </>
  );

export default function JobContent({ job, related }) {
  const { company } = job;
  return (
    <DisplayWrapper>
      <Main>
        <JobDetails>
          <PageTitle>{job.title}</PageTitle>
          <JobFacts job={job} />
          <Tags tags={job.tags} date={job.publishedAt} />
          <ApplyPanel key={job._id} jobId={job._id} />
          <h2>Overview</h2>
          <LongText>{job.overview}</LongText>
          <Points heading="Responsibilities" points={job.responsibilities} />
          <Points heading="Qualifications" points={job.qualifications} />
          <h2>About {company.name}</h2>
          <SoftText>
            {[company.industry, company.location].filter(Boolean).join(" / ")}
          </SoftText>
          {company.about && <LongText>{company.about}</LongText>}
          {company.website && (
            <a href={company.website} target="_blank" rel="noreferrer nofollow">
              Visit website <i className="bi bi-box-arrow-up-right"></i>
            </a>
          )}
        </JobDetails>
      </Main>
      {related.length > 0 && (
        <Related>
          <h2>Jobs you might be interested in</h2>
          {related.map((other) => (
            <JobCard key={other._id} job={other} />
          ))}
        </Related>
      )}
    </DisplayWrapper>
  );
}

const DisplayWrapper = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 3fr);
  align-items: start;
  gap: 2rem;
  margin: 1rem 0 4rem;

  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Main = styled.main`
  min-width: 0;
`;

const JobDetails = styled(Card)`
  overflow-wrap: anywhere;

  h2 {
    font-size: 20px;
    font-weight: 900;
    margin: 1.75rem 0 0.5rem !important;
  }
  ul {
    margin: 0;
    padding-left: 1.25rem;
  }
  a {
    font-weight: 600;
  }
`;

const LongText = styled.p`
  white-space: pre-line;
`;

const Related = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  h2 {
    font-size: 16px;
    font-weight: 600;
  }
  a {
    height: auto;
  }
`;
