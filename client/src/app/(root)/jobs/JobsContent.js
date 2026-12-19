"use client";

import styled from "styled-components";
import { useRouter } from "next/navigation";
import { JobRow } from "@/app/components/JobCard";
import SearchBox from "@/app/components/SearchBox";
import {
  Button,
  Input,
  Pagination,
  Pill,
  PillRow,
  Select,
  SoftText,
} from "@/app/components/ui";
import { JOB_TYPES } from "@/app/lib/jobs";

const SORTS = [
  { value: "recent", label: "Most Recent" },
  { value: "trending", label: "Trending" },
  { value: "salary", label: "Highest Salary" },
];

// The choices live in the address, so a search can be shared or bookmarked
export default function JobsContent({ filters, result }) {
  const router = useRouter();
  const { q, page, ...otherFilters } = filters;

  const change = (changes) => {
    const params = { ...filters, page: "", ...changes };
    for (const name in params) if (!params[name]) delete params[name];
    router.push(`/jobs?${new URLSearchParams(params)}`);
  };

  return (
    <DisplayWrapper>
      <HeaderWrapper>
        <Heading data-aos="fade-up">Finding a job</Heading>
        <Description data-aos="fade-up" data-aos-delay="100">
          Your guide to a smarter, faster job search.
        </Description>
      </HeaderWrapper>
      <SearchBox query={q} filters={otherFilters} />
      <JobsWrapper>
        <FiltersWrapper>
          <PillRow>
            {SORTS.map((sort) => (
              <Pill
                key={sort.value}
                aria-pressed={(filters.sort ?? "recent") === sort.value}
                onClick={() => change({ sort: sort.value })}
              >
                {sort.label}
              </Pill>
            ))}
          </PillRow>
          <Narrow
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              change({ location: form.get("location").trim() });
            }}
          >
            <Select
              aria-label="Job type"
              value={filters.type ?? ""}
              onChange={(event) => change({ type: event.target.value })}
            >
              <option value="">All job types</option>
              {JOB_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </Select>
            <Input
              key={filters.location}
              name="location"
              aria-label="Location"
              placeholder="Location"
              maxLength={100}
              defaultValue={filters.location}
            />
            <Button type="submit" $light>
              Apply
            </Button>
          </Narrow>
        </FiltersWrapper>
        <SoftText role="status">
          {result.total === 0
            ? "No jobs match your search. Try fewer words or another location."
            : `${result.total} ${result.total === 1 ? "job" : "jobs"} found`}
        </SoftText>
        {result.items.map((job) => (
          <JobRow key={job._id} job={job} />
        ))}
        <Pagination
          page={result.page}
          pages={result.pages}
          onChange={(next) => change({ page: String(next) })}
        />
      </JobsWrapper>
    </DisplayWrapper>
  );
}

const DisplayWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin: 0 0 4rem;
`;

const HeaderWrapper = styled.div`
  width: 100%;
  height: 250px;
  background-image: url("/assets/gradient-background.jpg");
  background-size: cover;
  background-position: center;
  border-radius: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
  padding: 0 100px;

  @media (max-width: 1024px) {
    padding: 0 50px;
  }
  @media (max-width: 768px) {
    padding: 0 40px;
  }
  @media (max-width: 550px) {
    padding: 0 30px;
  }
  @media (max-width: 425px) {
    padding: 0 20px;
  }
`;

const Heading = styled.h1`
  font-size: 60px;
  font-weight: 900;
  letter-spacing: 1px;
  margin-top: 50px !important;
  filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));

  @media (max-width: 1024px) {
    font-size: 50px;
  }
  @media (max-width: 768px) {
    font-size: 40px;
  }
`;

const Description = styled.p`
  max-width: 600px;
  font-size: 18px;
  filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));

  @media (max-width: 500px) {
    font-size: 16px;
  }
`;

const JobsWrapper = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin: 4rem auto 0;

  @media (max-width: 1024px) {
    width: 100%;
  }
`;

const FiltersWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const Narrow = styled.form`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`;
