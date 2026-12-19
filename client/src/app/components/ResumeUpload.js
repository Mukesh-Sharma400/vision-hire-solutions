"use client";

import { useId } from "react";
import styled from "styled-components";
import { useSave } from "@/app/lib/useSave";

// Uploads as soon as a file is chosen. `onSaved` receives the new resume.
export const ResumeUpload = ({ label, onSaved }) => {
  const id = useId();
  const { save, isSaving } = useSave();

  const handleChange = async (event) => {
    const input = event.currentTarget;
    const [file] = input.files;
    if (!file) return;
    const body = new FormData();
    body.append("resume", file);
    const data = await save("PUT", "/seeker/resume", body, "Resume saved");
    input.value = ""; // so the same file can be tried again
    if (data) onSaved(data.profile.resume);
  };

  return (
    <Wrapper>
      <input
        id={id}
        type="file"
        accept="application/pdf"
        disabled={isSaving}
        onChange={handleChange}
      />
      <label htmlFor={id}>
        <i className="bi bi-upload"></i>
        <span>
          <b>{isSaving ? "Uploading..." : label}</b>
          PDF, up to 2 MB
        </span>
      </label>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }
  label {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px 18px;
    line-height: 1.35;
    color: var(--soft);
    border: 1px solid #8ba39c;
    border-radius: var(--radius-small);
    cursor: pointer;
  }
  label:hover {
    border-color: var(--teal);
    background: var(--mist);
  }
  input:focus-visible + label {
    outline: 3px solid var(--marigold);
    outline-offset: 2px;
  }
  i {
    font-size: 22px;
    color: var(--teal);
  }
  b {
    display: block;
    color: var(--ink);
  }
`;
