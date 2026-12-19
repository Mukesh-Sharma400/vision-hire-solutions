"use client";

import Link from "next/link";
import styled from "styled-components";
import { formatDate, formatSalary } from "@/app/lib/jobs";
import { useSavedJob } from "@/app/lib/useSavedJob";

// The whole card opens the job, with the save button on top of it
export const JobCard = ({ job }) => {
  const { canSave, isSaved, toggle } = useSavedJob(job._id);
  return (
    <Wrapper>
      <Top>
        <div>
          <h3>
            <CardLink href={`/job/${job._id}`}>{job.title}</CardLink>
          </h3>
          <p>{job.company.name}</p>
        </div>
        {canSave && (
          <SaveButton
            type="button"
            aria-pressed={isSaved}
            aria-label={`Save ${job.title}`}
            title={isSaved ? "Remove from saved jobs" : "Save job"}
            onClick={toggle}
          >
            <i
              className={`bi ${isSaved ? "bi-bookmark-fill" : "bi-bookmark"}`}
            ></i>
          </SaveButton>
        )}
      </Top>
      <Salary>{formatSalary(job.salary)}</Salary>
      <JobFacts job={job} />
      {job.tags?.length > 0 && <Tags tags={job.tags} />}
    </Wrapper>
  );
};

export const JobFacts = ({ job }) => (
  <Facts>
    <li>
      <i className="bi bi-geo-alt"></i> {job.location}
    </li>
    <li>
      <i className="bi bi-briefcase"></i> {job.type}
    </li>
    {job.publishedAt && (
      <li>
        <i className="bi bi-calendar3"></i> Posted {formatDate(job.publishedAt)}
      </li>
    )}
  </Facts>
);

export const Tags = ({ tags }) => (
  <TagList aria-label="Skills">
    {tags.map((tag) => (
      <li key={tag}>{tag}</li>
    ))}
  </TagList>
);

const Wrapper = styled.article`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px;
  color: var(--ink);
  background: white;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: border-color 0.15s;

  &:hover {
    border-color: var(--teal);
  }
  &:hover h3 {
    color: var(--teal);
  }
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;

  > div {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  h3 {
    font-size: 23px;
  }
  p {
    margin-top: 3px;
    color: var(--soft);
  }
`;

const CardLink = styled(Link)`
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: var(--radius);
  }
  &:focus-visible {
    outline: 0;
    box-shadow: none;
  }
  &:focus-visible::after {
    outline: 3px solid var(--marigold);
    box-shadow: 0 0 0 2px var(--ink);
  }
`;

const SaveButton = styled.button`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  margin: -8px -10px 0 0;
  font-size: 20px;
  color: var(--teal);
  border-radius: var(--radius-small);

  &:hover {
    background: var(--mist);
  }
`;

const Salary = styled.p`
  font-family: var(--heading);
  font-size: 19px;
  font-weight: 600;
`;

const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 2px 18px;
  color: var(--soft);

  i {
    margin-right: 3px;
    font-size: 0.9em;
  }
`;

const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: auto;
  padding-top: 6px;

  li {
    padding: 2px 10px;
    font-size: 15px;
    background: var(--mist);
    border-radius: 6px;
  }
`;
