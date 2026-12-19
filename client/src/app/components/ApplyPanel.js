"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import { api } from "@/app/lib/api";
import { useSavedJob } from "@/app/lib/useSavedJob";
import { ResumeLink } from "./ListPage";
import { useAuth, useToast } from "./Providers";
import { ResumeUpload } from "./ResumeUpload";
import { StatusSteps } from "./StatusSteps";
import {
  Button,
  ErrorText,
  Field,
  Form,
  LinkButton,
  SoftText,
  TextArea,
  TextLink,
} from "./ui";

export const ApplyPanel = ({ jobId }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <Panel />;
  if (!user) {
    return (
      <Panel>
        <LinkButton href={`/register?next=/job/${jobId}`}>
          Sign up to apply
        </LinkButton>
        <SoftText>
          Have an account?{" "}
          <TextLink href={`/login?next=/job/${jobId}`}>Log in</TextLink>
        </SoftText>
      </Panel>
    );
  }
  if (user.role !== "seeker") {
    return (
      <Panel>
        <SoftText>Only job seeker accounts can apply.</SoftText>
      </Panel>
    );
  }
  return <SeekerPanel jobId={jobId} />;
};

const SeekerPanel = ({ jobId }) => {
  const showToast = useToast();
  const { isSaved, toggle } = useSavedJob(jobId);
  const [application, setApplication] = useState(null);
  const [resume, setResume] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api(`/seeker/applications/for/${jobId}`),
      api("/seeker/profile"),
    ])
      .then(([{ application }, { profile }]) => {
        setApplication(application);
        setResume(profile.resume);
        setIsReady(true);
      })
      .catch((problem) => setError(problem.message));
  }, [jobId]);

  const handleApply = async (event) => {
    event.preventDefault();
    const coverLetter = new FormData(event.currentTarget).get("coverLetter");
    setIsBusy(true);
    setError("");
    try {
      const data = await api(`/jobs/${jobId}/apply`, {
        method: "POST",
        body: { coverLetter },
      });
      setApplication(data.application);
      showToast("Application sent");
    } catch (problem) {
      setError(problem.message);
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <Panel>
      {isReady && application && (
        <>
          <StatusSteps status={application.status} />
          <LinkButton href="/account" $kind="plain">
            See my applications
          </LinkButton>
        </>
      )}
      {isReady && !application && !resume && (
        <>
          <ResumeUpload label="Add your resume to apply" onSaved={setResume} />
          <SoftText>You only do this once.</SoftText>
        </>
      )}
      {isReady && !application && resume && (
        <Form onSubmit={handleApply}>
          <p>
            Sending <ResumeLink resume={resume} />
          </p>
          <Field
            as={TextArea}
            label="Message to the company (optional)"
            name="coverLetter"
            maxLength={3000}
          />
          <Button type="submit" disabled={isBusy}>
            {isBusy ? "Sending..." : "Send application"}
          </Button>
        </Form>
      )}
      {error && <ErrorText>{error}</ErrorText>}
      {!application && (
        <Button $kind="plain" aria-pressed={isSaved} onClick={toggle}>
          <i
            className={`bi ${isSaved ? "bi-bookmark-fill" : "bi-bookmark"}`}
          ></i>
          {isSaved ? "Saved" : "Save for later"}
        </Button>
      )}
    </Panel>
  );
};

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 46px;
  margin-top: 20px;

  > a:first-child,
  > button,
  > form > button,
  > div + a {
    width: 100%;
  }
`;
