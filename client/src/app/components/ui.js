"use client";

// Shared building blocks, in the style of the public pages

import Link from "next/link";
import { useId } from "react";
import styled, { css } from "styled-components";

const shadow = `rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
    rgba(0, 0, 0, 0.3) 0px 1px 3px -1px`;

const button = css`
  width: fit-content;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 22px;
  font-size: 15px;
  font-weight: 600;
  border-radius: 30px;
  cursor: pointer;
  color: ${(props) => (props.$light ? "black" : "white")};
  background-color: ${(props) => (props.$light ? "#f5f5fa" : "black")};

  &:hover {
    color: white;
    background-color: #6598f3;
  }
  &:focus-visible {
    outline: 3px solid #6598f3;
    outline-offset: 2px;
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Button = styled.button.attrs((props) => ({
  type: props.type ?? "button",
}))`
  ${button}
`;

export const LinkButton = styled(Link)`
  ${button}
`;

export const Card = styled.div`
  width: 100%;
  padding: 1.5rem;
  border-radius: 15px;
  background: white;
  box-shadow: ${shadow};

  @media (max-width: 425px) {
    padding: 1rem;
  }
`;

export const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 1.25rem;
`;

const inputStyle = css`
  width: 100%;
  font-size: 16px;
  color: black;
  background: white;
  border-radius: 10px;
  border: 1px solid ${(props) =>
    props["aria-invalid"] ? "#c0392b" : "rgba(0, 0, 0, 0.2)"};

  &::placeholder {
    color: rgba(0, 0, 0, 0.35);
  }
  &:focus {
    border-color: #6598f3;
    box-shadow: 0 0 0 2px rgba(101, 152, 243, 0.4);
  }
`;

export const Input = styled.input`
  ${inputStyle}
  height: 50px;
  padding: 0 1rem;
`;

export const Select = styled.select`
  ${inputStyle}
  height: 50px;
  padding: 0 1rem;
  outline: none;
`;

export const TextArea = styled.textarea`
  ${inputStyle}
  min-height: 130px;
  padding: 0.7rem 1rem;
`;

// A label, its input, and a hint or what is wrong with it
export const Field = ({ label, as: As = Input, hint, error, children, ...props }) => {
  const id = useId();
  return (
    <FieldWrapper>
      <label htmlFor={id}>{label}</label>
      <As
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        {...props}
      >
        {children}
      </As>
      {(error || hint) && (
        <FieldNote id={`${id}-note`} $isError={Boolean(error)}>
          {error || hint}
        </FieldNote>
      )}
    </FieldWrapper>
  );
};

const FieldWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 14px;
    font-weight: 600;
  }
`;

const FieldNote = styled.p`
  font-size: 13px;
  color: ${(props) => (props.$isError ? "#c0392b" : "#63668a")};
`;

export const ErrorText = styled.p.attrs({ role: "alert" })`
  font-size: 15px;
  color: #c0392b;
`;

export const SoftText = styled.p`
  font-size: 15px;
  color: #63668a;
  overflow-wrap: anywhere;
`;

export const PageTitle = styled.h1`
  font-size: 34px;
  font-weight: 900;

  @media (max-width: 500px) {
    font-size: 28px;
  }
`;

export const Notice = styled.div`
  padding: 1rem 1.25rem;
  border-radius: 15px;
  font-size: 15px;
  background: #fff6dd;
`;

export const Pill = styled.button.attrs({ type: "button" })`
  min-height: 40px;
  padding: 0 18px;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  border-radius: 30px;
  cursor: pointer;
  color: ${(props) => (props["aria-pressed"] ? "white" : "black")};
  background: ${(props) => (props["aria-pressed"] ? "black" : "white")};
  border: 1px solid ${(props) =>
    props["aria-pressed"] ? "black" : "rgba(0, 0, 0, 0.2)"};

  &:hover {
    border-color: black;
  }
  &:focus-visible {
    outline: 3px solid #6598f3;
  }
`;

export const PillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

const BADGES = {
  pending: ["Waiting for approval", "#fff0c2", "#6b4e00"],
  approved: ["Approved", "#d9f5e3", "#14532d"],
  published: ["Published", "#d9f5e3", "#14532d"],
  rejected: ["Rejected", "#fde0dc", "#8a1c10"],
  closed: ["Closed", "#e8e8ef", "#3c3e57"],
  applied: ["Applied", "#e1ebfe", "#1d3f86"],
  shortlisted: ["Shortlisted", "#e1ebfe", "#1d3f86"],
  interview: ["Interview", "#fff0c2", "#6b4e00"],
  hired: ["Hired", "#d9f5e3", "#14532d"],
  withdrawn: ["Withdrawn", "#e8e8ef", "#3c3e57"],
  blocked: ["Blocked", "#fde0dc", "#8a1c10"],
};

export const Badge = ({ status }) => {
  const [label, background, color] = BADGES[status];
  return <BadgeWrapper style={{ background, color }}>{label}</BadgeWrapper>;
};

const BadgeWrapper = styled.span`
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  border-radius: 25px;
`;

export const Pagination = ({ page, pages, onChange }) =>
  pages > 1 && (
    <PaginationWrapper aria-label="Pages">
      <Button $light disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </Button>
      <span>
        Page {page} of {pages}
      </span>
      <Button $light disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Next
      </Button>
    </PaginationWrapper>
  );

const PaginationWrapper = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  font-size: 15px;
`;
