"use client";

// Shared building blocks, so every page looks and behaves the same

import Link from "next/link";
import { useId, useState } from "react";
import styled, { css } from "styled-components";

export const Container = styled.div`
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 var(--gutter);
`;

const KINDS = {
  primary: ["var(--peacock)", "white", "var(--peacock)", "var(--teal)"],
  bright: ["var(--marigold)", "var(--ink)", "var(--marigold)", "#ffc65c"],
  plain: ["white", "var(--ink)", "var(--line)", "var(--mist)"],
  danger: ["white", "var(--danger)", "#e9c4c1", "#fdf1f0"],
};

// $kind: primary (default), bright (on dark backgrounds), plain or danger
const button = css`
  ${({ $kind = "primary" }) => {
    const [background, color, border, hover] = KINDS[$kind];
    return css`
      color: ${color};
      background: ${background};
      border: 1px solid ${border};

      &:hover:not(:disabled) {
        background: ${hover};
      }
    `;
  }}
  width: fit-content;
  min-height: 46px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 20px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  border-radius: var(--radius-small);
  transition: background-color 0.15s;

  &:disabled {
    opacity: 0.55;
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

// Asks once more, in place, before doing something that can't be undone
export const ConfirmButton = ({ label, question, onConfirm }) => {
  const [isAsking, setIsAsking] = useState(false);
  if (!isAsking) {
    return (
      <Button $kind="plain" onClick={() => setIsAsking(true)}>
        {label}
      </Button>
    );
  }
  return (
    <Confirm role="group" aria-label={question}>
      <p>{question}</p>
      <Button autoFocus $kind="plain" onClick={() => setIsAsking(false)}>
        Keep it
      </Button>
      <Button
        $kind="danger"
        onClick={() => {
          setIsAsking(false);
          onConfirm();
        }}
      >
        {label}
      </Button>
    </Confirm>
  );
};

const Confirm = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;

  p {
    flex: 1 1 200px;
    font-size: 15px;
  }
`;

export const Card = styled.div`
  width: 100%;
  padding: clamp(18px, 2.4vw, 26px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: white;
`;

export const CardTitle = styled.h2`
  font-size: 23px;
`;

export const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 20px;
`;

const inputStyle = css`
  width: 100%;
  min-width: 0;
  color: var(--ink);
  background: white;
  border-radius: var(--radius-small);
  border: 1px solid
    ${(props) => (props["aria-invalid"] ? "var(--danger)" : "#8ba39c")};

  &::placeholder {
    color: #6b807a;
  }
  &:hover:not(:disabled) {
    border-color: var(--ink);
  }
  &:disabled {
    color: var(--soft);
    background: var(--mist);
  }
`;

export const Input = styled.input`
  ${inputStyle}
  height: 48px;
  padding: 0 14px;

  &[type="file"] {
    padding: 8px;
  }
  &::file-selector-button {
    height: 30px;
    margin-right: 12px;
    padding: 0 12px;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
    background: var(--mist);
    border: 0;
    border-radius: 6px;
    cursor: pointer;
  }
`;

export const Select = styled.select`
  ${inputStyle}
  height: 48px;
  padding: 0 38px 0 14px;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%2310231f' stroke-width='2'%3E%3Cpath d='m3 6 5 5 5-5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 13px center;
  background-size: 14px;
`;

export const TextArea = styled.textarea`
  ${inputStyle}
  min-height: 130px;
  padding: 11px 14px;
  resize: vertical;
`;

// A label, its input, and a hint or what is wrong with it. Everything is required
// unless the label says "optional".
export const Field = ({
  label,
  as: As = Input,
  hint,
  error,
  children,
  ...props
}) => {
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

export const PasswordField = (props) => {
  const [isShown, setIsShown] = useState(false);
  return (
    <PasswordWrapper>
      <Field {...props} type={isShown ? "text" : "password"} />
      <button
        type="button"
        aria-pressed={isShown}
        aria-label="Show password"
        onClick={() => setIsShown(!isShown)}
      >
        {isShown ? "Hide" : "Show"}
      </button>
    </PasswordWrapper>
  );
};

const PasswordWrapper = styled.div`
  position: relative;

  > button {
    position: absolute;
    top: 0;
    right: 0;
    padding: 0 4px;
    font-size: 15px;
    font-weight: 600;
    color: var(--teal);
  }
`;

const FieldWrapper = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 16px;
    font-weight: 600;
  }
`;

const FieldNote = styled.p`
  font-size: 15px;
  line-height: 1.4;
  color: ${(props) => (props.$isError ? "var(--danger)" : "var(--soft)")};
`;

export const ErrorText = styled.p.attrs({ role: "alert" })`
  padding: 12px 16px;
  color: var(--danger);
  background: #fdf1f0;
  border-radius: var(--radius-small);
`;

export const SoftText = styled.p`
  color: var(--soft);
  overflow-wrap: anywhere;
`;

export const TextLink = styled(Link)`
  font-weight: 600;
  color: var(--teal);
  text-decoration: underline;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;

  &:hover {
    color: var(--ink);
  }
`;

export const PageTitle = styled.h1`
  font-size: clamp(32px, 4vw, 42px);
  overflow-wrap: anywhere;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(30px, 4vw, 44px);
`;

export const Notice = styled.div`
  padding: 14px 18px;
  border-radius: var(--radius-small);
  background: #fff3d9;
`;

export const Pill = styled.button.attrs({ type: "button" })`
  min-height: 42px;
  padding: 0 16px;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  border-radius: var(--radius-small);
  color: ${(props) => (props["aria-pressed"] ? "white" : "var(--ink)")};
  background: ${(props) => (props["aria-pressed"] ? "var(--peacock)" : "white")};
  border: 1px solid
    ${(props) => (props["aria-pressed"] ? "var(--peacock)" : "var(--line)")};

  &:hover {
    border-color: var(--peacock);
  }
`;

export const PillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

const GOOD = ["#d8f0e6", "#0b4f3a"];
const WAITING = ["#ffecc2", "#5e4100"];
const INFO = ["#dfe8fb", "#1f3c86"];
const OVER = ["#e6ecea", "#3c4f4a"];
const BAD = ["#fbe3e1", "#8c1c15"];

const BADGES = {
  pending: ["Waiting for approval", WAITING],
  approved: ["Approved", GOOD],
  published: ["Live", GOOD],
  rejected: ["Not approved", BAD],
  closed: ["Closed", OVER],
  applied: ["Applied", INFO],
  shortlisted: ["Shortlisted", INFO],
  interview: ["Interview", WAITING],
  hired: ["Hired", GOOD],
  withdrawn: ["Withdrawn", OVER],
  blocked: ["Blocked", BAD],
};

// `label` replaces the usual words, e.g. for an application that was rejected
export const Badge = ({ status, label }) => {
  const [text, [background, color]] = BADGES[status];
  return (
    <BadgeWrapper style={{ background, color }}>{label ?? text}</BadgeWrapper>
  );
};

const BadgeWrapper = styled.span`
  padding: 4px 11px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  border-radius: 7px;
`;

// What to show when a list has nothing in it, with a way forward
export const Empty = ({ title, text, children }) => (
  <EmptyWrapper>
    <CardTitle>{title}</CardTitle>
    {text && <SoftText>{text}</SoftText>}
    {children}
  </EmptyWrapper>
);

const EmptyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: clamp(24px, 4vw, 44px);
  border-radius: var(--radius);
  background: var(--mist);
`;

export const Pagination = ({ page, pages, onChange }) =>
  pages > 1 && (
    <PaginationWrapper aria-label="Pages">
      <Button
        $kind="plain"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Previous
      </Button>
      <span>
        Page {page} of {pages}
      </span>
      <Button
        $kind="plain"
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </Button>
    </PaginationWrapper>
  );

const PaginationWrapper = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding-top: 8px;
`;
