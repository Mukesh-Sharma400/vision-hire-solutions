"use client";

import Link from "next/link";
import styled from "styled-components";
import { useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import { useAuth, useToast } from "./Providers";
import {
  Badge,
  Button,
  Field,
  Form,
  LinkButton,
  Notice,
  PillRow,
  TextArea,
} from "./ui";

export const ApplyPanel = ({ jobId }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <Panel />;
  if (!user) {
    return (
      <Panel>
        <LinkButton href={`/login?next=/job/${jobId}`}>Log in to apply</LinkButton>
      </Panel>
    );
  }
  // Only job seekers apply
  return user.role === "seeker" && <SeekerPanel jobId={jobId} />;
};

const SeekerPanel = ({ jobId }) => {
  const { user, setUser } = useAuth();
  const showToast = useToast();
  const [state, setState] = useState(null); // { application, resume }
  const [isOpen, setIsOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const isSaved = user.savedJobs.includes(jobId);

  useEffect(() => {
    Promise.all([
      api(`/seeker/applications/for/${jobId}`),
      api("/seeker/profile"),
    ])
      .then(([{ application }, { profile }]) =>
        setState({ application, resume: profile.resume })
      )
      .catch((problem) => setError(problem.message));
  }, [jobId]);

  const handleSave = async () => {
    try {
      await api(`/seeker/saved/${jobId}`, { method: isSaved ? "DELETE" : "PUT" });
      setUser({
        ...user,
        savedJobs: isSaved
          ? user.savedJobs.filter((id) => id !== jobId)
          : [...user.savedJobs, jobId],
      });
    } catch (problem) {
      showToast(problem.message);
    }
  };

  const handleApply = async (event) => {
    event.preventDefault();
    const coverLetter = new FormData(event.currentTarget).get("coverLetter");
    setIsBusy(true);
    setError("");
    try {
      const { application } = await api(`/jobs/${jobId}/apply`, {
        method: "POST",
        body: { coverLetter },
      });
      setState({ ...state, application });
      setIsOpen(false);
      showToast("Application sent. Good luck!");
    } catch (problem) {
      setError(problem.message);
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <Panel>
      <PillRow>
        {state?.application && <Badge status={state.application.status} />}
        {state && !state.application && state.resume && !isOpen && (
          <Button onClick={() => setIsOpen(true)}>Apply</Button>
        )}
        <Button $light aria-pressed={isSaved} onClick={handleSave}>
          <i className={`bi ${isSaved ? "bi-bookmark-fill" : "bi-bookmark"}`}></i>
          {isSaved ? "Saved" : "Save"}
        </Button>
      </PillRow>
      {state && !state.application && !state.resume && (
        <Notice>
          Add your resume to apply. <Link href="/account/profile">Go to my profile</Link>
        </Notice>
      )}
      {isOpen && (
        <Form onSubmit={handleApply}>
          <Field
            as={TextArea}
            label="Cover letter (optional)"
            name="coverLetter"
            maxLength={3000}
            hint={`Your profile and resume (${state.resume.filename}) will be sent with it.`}
          />
          <PillRow>
            <Button type="submit" disabled={isBusy}>
              {isBusy ? "Sending..." : "Send application"}
            </Button>
            <Button $light onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
          </PillRow>
        </Form>
      )}
      {error && <Notice role="alert">{error}</Notice>}
    </Panel>
  );
};

const Panel = styled.div`
  min-height: 44px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.25rem;
`;
