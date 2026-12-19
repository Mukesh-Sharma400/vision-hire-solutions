"use client";

import { useRouter } from "next/navigation";
import styled from "styled-components";
import { Button } from "./ui";

// Job search by words and place. `filters` are the choices already made.
export const SearchForm = ({ filters = {} }) => {
  const router = useRouter();

  const handleSearch = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const params = {
      ...filters,
      page: "",
      q: form.get("q").trim(),
      location: form.get("location").trim(),
    };
    for (const name in params) if (!params[name]) delete params[name];
    router.push(`/jobs?${new URLSearchParams(params)}`);
  };

  return (
    <Wrapper role="search" onSubmit={handleSearch}>
      <label>
        <i className="bi bi-search"></i>
        <input
          key={filters.q}
          name="q"
          type="search"
          maxLength={100}
          defaultValue={filters.q}
          aria-label="Job title, skill or company"
          placeholder="Job title, skill or company"
        />
      </label>
      <label>
        <i className="bi bi-geo-alt"></i>
        <input
          key={filters.location}
          name="location"
          type="search"
          maxLength={100}
          defaultValue={filters.location}
          aria-label="City"
          placeholder="City"
        />
      </label>
      <Button type="submit" $kind="bright">
        Search jobs
      </Button>
    </Wrapper>
  );
};

const Wrapper = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) auto;
  gap: 6px;
  padding: 7px;
  color: var(--ink);
  background: white;
  border: 1px solid var(--line);
  border-radius: var(--radius);

  label {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-left: 12px;
    border-radius: var(--radius-small);

    &:focus-within {
      box-shadow: inset 0 0 0 2px var(--teal);
    }
  }
  label + label {
    border-left: 1px solid var(--line);
    border-radius: 0 var(--radius-small) var(--radius-small) 0;
  }
  input {
    width: 100%;
    height: 48px;
    border: 0;
    outline: 0;
    box-shadow: none;
    background: none;
  }
  input::placeholder {
    color: #5c716b;
  }
  button {
    min-height: 48px;
  }

  @media (max-width: 620px) {
    grid-template-columns: minmax(0, 1fr);

    label + label {
      border-left: 0;
      border-top: 1px solid var(--line);
      border-radius: var(--radius-small);
    }
    button {
      width: 100%;
    }
  }
`;
