"use client";

import Link from "next/link";
import styled from "styled-components";
import { formatDate, formatSalary, jobIcon } from "@/app/lib/jobs";

const shadow = `rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
    rgba(0, 0, 0, 0.3) 0px 1px 3px -1px`;

// For a grid or narrow column
export const JobCard = ({ job }) => (
  <CardWrapper href={`/job/${job._id}`} data-aos="fade-up">
    <Icon>
      <i className={jobIcon(job.title)}></i>
    </Icon>
    <Title>{job.title}</Title>
    <Company>{job.company.name}</Company>
    <Soft>
      <i className="bi bi-geo-alt-fill"></i> {job.location} / {job.type}
    </Soft>
    <Salary>
      <b>{formatSalary(job.salary)}</b> Avg. salary
    </Salary>
  </CardWrapper>
);

// Full width, for lists
export const JobRow = ({ job }) => (
  <RowWrapper href={`/job/${job._id}`}>
    <Icon>
      <i className={jobIcon(job.title)}></i>
    </Icon>
    <RowData>
      <Title>{job.title}</Title>
      <JobFacts job={job} />
      <Tags tags={job.tags} date={job.publishedAt} />
    </RowData>
  </RowWrapper>
);

export const JobFacts = ({ job }) => (
  <Facts>
    <span>{job.company.name}</span>
    <span>{job.location}</span>
    <span>{job.type}</span>
    <Salary>
      Avg. salary <b>{formatSalary(job.salary)}</b>
    </Salary>
  </Facts>
);

export const Tags = ({ tags, date }) => (
  <TagsWrapper>
    {tags.map((tag) => (
      <Tag key={tag}>{tag}</Tag>
    ))}
    {date && (
      <PostedOn>
        <i className="bi bi-calendar"></i> {formatDate(date)}
      </PostedOn>
    )}
  </TagsWrapper>
);

const CardWrapper = styled(Link)`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: ${shadow};

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
  }
`;

const RowWrapper = styled(CardWrapper)`
  height: auto;
  flex-direction: row;
  gap: 1rem;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const RowData = styled.div`
  width: 100%;
  min-width: 0;
`;

const Icon = styled.div`
  width: 55px;
  height: 55px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
  background-color: #f5f5fa;
  border-radius: 50%;
`;

const Title = styled.h3`
  color: black;
  font-size: 19px;
  font-weight: 700;
`;

const Company = styled.p`
  font-size: 15px;
  font-weight: 600;
`;

const Soft = styled.p`
  color: #63668a;
  font-size: 15px;
`;

const Salary = styled.p`
  font-size: 14px;
  color: #63668a;

  b {
    display: inline-block;
    color: black;
    font-weight: 600;
    border: 1px solid darkgray;
    padding: 5px 12px;
    border-radius: 25px;
  }
`;

const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin-top: 6px;
  font-size: 15px;

  span::after {
    content: "/";
    color: #8083a3;
    margin-left: 10px;
  }
`;

const TagsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
`;

const Tag = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #63668a;
  background-color: #f5f5fa;
  padding: 6px 12px;
  border-radius: 25px;
`;

const PostedOn = styled.span`
  margin-left: auto;
  font-size: 14px;
  font-weight: 600;
`;
