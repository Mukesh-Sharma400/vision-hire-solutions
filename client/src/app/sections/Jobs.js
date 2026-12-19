"use client";

import Link from "next/link";
import styled from "styled-components";
import { JobCard } from "@/app/components/JobCard";

export default function Jobs({ jobs }) {
  if (jobs.length === 0) return null;

  return (
    <DisplayWrapper>
      <HeadingWrapper>
        <Heading>Trending jobs</Heading>
        <AllJobsBtn href="/jobs" data-aos="fade-right">
          <i className="bi bi-three-dots"></i> <span>See all jobs</span>
        </AllJobsBtn>
      </HeadingWrapper>
      <JobsWrapper>
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </JobsWrapper>
    </DisplayWrapper>
  );
}

const DisplayWrapper = styled.div`
  margin-top: 100px;
`;

const HeadingWrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Heading = styled.h3`
  font-size: 25px;
  font-weight: 700;

  @media (max-width: 425px) {
    font-size: 23px;
  }
  @media (max-width: 375px) {
    font-size: 20px;
  }
  @media (max-width: 320px) {
    font-size: 16px;
  }
`;

const AllJobsBtn = styled(Link)`
  width: fit-content;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: black;
  background-color: #f5f5fa;
  font-size: 20px;
  padding: 0 20px;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
    rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;

  span {
    font-size: 14px;
    font-weight: 600;
    margin-left: 15px;
  }

  &:hover {
    background-color: rgba(230, 230, 240);
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
    transition: all 0.3s ease-in-out !important;
  }

  @media (max-width: 500px) {
    font-size: 18px;
    padding: 0 15px;
  }
  @media (max-width: 425px) {
    font-size: 17px;
    height: 45px;

    span {
      margin-left: 10px;
    }
  }
  @media (max-width: 375px) {
    font-size: 16px;
    height: 40px;
  }
  @media (max-width: 320px) {
    span {
      font-size: 12px;
    }
  }
`;

const JobsWrapper = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;
