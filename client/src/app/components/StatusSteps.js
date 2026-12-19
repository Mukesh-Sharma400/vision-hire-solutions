"use client";

import styled from "styled-components";
import { Badge } from "./ui";

const STEPS = [
  { status: "applied", label: "Applied" },
  { status: "shortlisted", label: "Shortlisted" },
  { status: "interview", label: "Interview" },
  { status: "hired", label: "Hired" },
];

// How far an application has come
export const StatusSteps = ({ status }) => {
  const current = STEPS.findIndex((step) => step.status === status);
  if (current < 0) {
    return (
      <div>
        <Badge
          status={status}
          label={status === "rejected" ? "Not selected" : undefined}
        />
      </div>
    );
  }
  return (
    <List aria-label="Application progress">
      {STEPS.map((step, index) => (
        <Step
          key={step.status}
          $isDone={index <= current}
          aria-current={index === current ? "step" : undefined}
        >
          {step.label}
        </Step>
      ))}
    </List>
  );
};

const List = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
`;

const Step = styled.li`
  padding-top: 8px;
  font-size: 14.5px;
  line-height: 1.3;
  color: ${(props) => (props.$isDone ? "var(--ink)" : "var(--soft)")};
  border-top: 5px solid
    ${(props) => (props.$isDone ? "var(--teal)" : "var(--line)")};

  &[aria-current] {
    font-weight: 700;
    border-color: var(--marigold);
  }
`;
