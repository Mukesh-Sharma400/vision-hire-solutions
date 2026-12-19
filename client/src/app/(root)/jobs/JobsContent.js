"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styled from "styled-components";
import { JobCard } from "@/app/components/JobCard";
import { SearchForm } from "@/app/components/SearchForm";
import {
  Button,
  Container,
  Empty,
  LinkButton,
  PageTitle,
  Pagination,
  Select,
} from "@/app/components/ui";
import { JOB_TYPES } from "@/app/lib/jobs";

const SORTS = [
  { value: "recent", label: "Newest first" },
  { value: "trending", label: "Most viewed" },
  { value: "salary", label: "Highest salary" },
];

const SALARIES = [3, 6, 10, 15, 25].map((lakh) => ({
  value: String(lakh * 100_000),
  label: `₹${lakh} lakh or more`,
}));

// What each filter in use is called, for the buttons that remove it
const describe = {
  q: (value) => `“${value}”`,
  location: (value) => value,
  type: (value) => value,
  minSalary: (value) =>
    SALARIES.find((salary) => salary.value === value)?.label ??
    "Minimum salary",
};

// The choices live in the address, so a search can be shared or bookmarked
export default function JobsContent({ filters, result }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false); // on small screens
  const inUse = Object.keys(describe).filter((name) => filters[name]);

  const change = (changes, options) => {
    const params = { ...filters, page: "", ...changes };
    for (const name in params) if (!params[name]) delete params[name];
    router.push(`/jobs?${new URLSearchParams(params)}`, options);
  };

  return (
    <>
      <Top>
        <Container>
          <PageTitle>Find jobs</PageTitle>
          <SearchForm filters={filters} />
        </Container>
      </Top>
      <Layout>
        <aside>
          <FilterToggle
            $kind="plain"
            aria-expanded={isOpen}
            aria-controls="filters"
            onClick={() => setIsOpen(!isOpen)}
          >
            <i className="bi bi-sliders"></i>{" "}
            {isOpen ? "Hide filters" : "Filters"}
          </FilterToggle>
          <Filters id="filters" $isOpen={isOpen}>
            <fieldset>
              <legend>Job type</legend>
              {["", ...JOB_TYPES].map((type) => (
                <label key={type}>
                  <input
                    type="radio"
                    name="type"
                    checked={(filters.type ?? "") === type}
                    onChange={() => change({ type }, { scroll: false })}
                  />
                  {type || "Any"}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Yearly salary</legend>
              {[{ value: "", label: "Any" }, ...SALARIES].map(
                ({ value, label }) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name="minSalary"
                      checked={(filters.minSalary ?? "") === value}
                      onChange={() =>
                        change({ minSalary: value }, { scroll: false })
                      }
                    />
                    {label}
                  </label>
                ),
              )}
            </fieldset>
          </Filters>
        </aside>

        <Results>
          <ResultsTop>
            <h2 role="status">
              {result.total} {result.total === 1 ? "job" : "jobs"}
            </h2>
            <Select
              aria-label="Sort by"
              value={filters.sort ?? "recent"}
              onChange={(event) =>
                change({ sort: event.target.value }, { scroll: false })
              }
            >
              {SORTS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </ResultsTop>
          {inUse.length > 0 && (
            <InUse>
              {inUse.map((name) => {
                const label = describe[name](filters[name]);
                return (
                  <button
                    key={name}
                    type="button"
                    aria-label={`Remove ${label}`}
                    onClick={() => change({ [name]: "" }, { scroll: false })}
                  >
                    {label} <i className="bi bi-x-lg"></i>
                  </button>
                );
              })}
            </InUse>
          )}
          {result.items.length === 0 && (
            <Empty
              title="No jobs match this search"
              text="Try fewer words, another city, or remove a filter."
            >
              <LinkButton href="/jobs">Show all jobs</LinkButton>
            </Empty>
          )}
          {result.items.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
          <Pagination
            page={result.page}
            pages={result.pages}
            onChange={(next) => change({ page: String(next) })}
          />
        </Results>
      </Layout>
    </>
  );
}

const Top = styled.section`
  padding: 40px 0 36px;
  color: white;
  background: var(--peacock);

  form {
    margin-top: 20px;
  }
`;

const Layout = styled(Container)`
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  align-items: start;
  gap: clamp(28px, 5vw, 64px);
  padding-top: 36px;
  padding-bottom: 80px;

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    padding-top: 20px;
  }
`;

const FilterToggle = styled(Button)`
  display: none;

  @media (max-width: 860px) {
    display: flex;
  }
`;

const Filters = styled.div`
  display: grid;
  gap: 30px;

  legend {
    margin-bottom: 8px;
    font-family: var(--heading);
    font-size: 20px;
    font-weight: 700;
  }
  label {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 38px;
    cursor: pointer;
  }
  label:hover {
    color: var(--teal);
  }
  input {
    width: 19px;
    height: 19px;
    accent-color: var(--peacock);
  }

  @media (max-width: 860px) {
    display: ${(props) => (props.$isOpen ? "grid" : "none")};
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 18px;
  }
`;

const Results = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;

  > article {
    height: auto;
  }
`;

const ResultsTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  h2 {
    font-size: 26px;
  }
  select {
    width: auto;
  }
`;

const InUse = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  button {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 40px;
    padding: 0 14px;
    font-weight: 600;
    background: #ffecc2;
    border-radius: var(--radius-small);
    overflow-wrap: anywhere;
  }
  button:hover {
    background: var(--marigold);
  }
  i {
    font-size: 13px;
  }
`;
