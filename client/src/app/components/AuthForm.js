"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styled from "styled-components";
import { api } from "@/app/lib/api";
import { FeatherEye } from "./Logo";
import { homeOf, useAuth } from "./Providers";
import {
  Button,
  ErrorText,
  Field,
  Form,
  PageTitle,
  PasswordField,
  SoftText,
  TextLink,
} from "./ui";

// Only an address on this site, so a link can't send people elsewhere after login
const isLocalPath = (path) => /^\/(?![/\\])[^\\]*$/.test(path ?? "");

const ROLES = [
  { value: "seeker", label: "I'm looking for a job", icon: "bi-person" },
  { value: "company", label: "I'm hiring", icon: "bi-building" },
];

const BENEFITS = {
  seeker: [
    "Apply with one resume, kept on your profile",
    "Save jobs and come back to them",
    "See where each application stands",
  ],
  company: [
    "Post jobs and edit them any time",
    "Read applications and resumes in one place",
    "Applicants see each status you set",
  ],
};

export const AuthForm = ({ mode, next, initialRole = "seeker" }) => {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const [role, setRole] = useState(initialRole);
  const [error, setError] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const isNew = mode === "register";
  const nextPath = isLocalPath(next) ? next : null;
  const query = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";

  // Also sends on people who were logged in already
  useEffect(() => {
    if (user) router.replace(nextPath ?? homeOf(user));
  }, [user, nextPath, router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setIsBusy(true);
    setError(null);
    try {
      const data = await api(isNew ? "/auth/register" : "/auth/login", {
        method: "POST",
        body: isNew ? { ...values, role } : values,
      });
      setUser(data.user);
    } catch (problem) {
      setError(problem);
      setIsBusy(false);
    }
  };

  const fields = error?.fields ?? {};

  return (
    <Wrapper>
      <Side>
        <FeatherEye />
        <ul>
          {BENEFITS[role].map((benefit) => (
            <li key={benefit}>
              <i className="bi bi-check-lg"></i> {benefit}
            </li>
          ))}
        </ul>
      </Side>
      <Main>
        <Form onSubmit={handleSubmit}>
          <div>
            <PageTitle>{isNew ? "Create an account" : "Log in"}</PageTitle>
            <SoftText>
              {isNew ? "Already have one? " : "New here? "}
              <TextLink href={`${isNew ? "/login" : "/register"}${query}`}>
                {isNew ? "Log in" : "Create an account"}
              </TextLink>
            </SoftText>
          </div>
          {isNew && (
            <Roles role="radiogroup" aria-label="Kind of account">
              {ROLES.map(({ value, label, icon }) => (
                <label key={value}>
                  <input
                    type="radio"
                    name="role"
                    value={value}
                    checked={role === value}
                    onChange={() => setRole(value)}
                  />
                  <i className={`bi ${icon}`}></i> {label}
                </label>
              ))}
            </Roles>
          )}
          {isNew && (
            <Field
              label="Your name"
              name="name"
              autoComplete="name"
              maxLength={80}
              required
              error={fields.name}
            />
          )}
          {isNew && role === "company" && (
            <Field
              label="Company name"
              name="companyName"
              autoComplete="organization"
              maxLength={120}
              required
              hint="We check new companies before their jobs go live."
              error={fields.companyName}
            />
          )}
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            required
            error={fields.email}
          />
          <PasswordField
            label="Password"
            name="password"
            autoComplete={isNew ? "new-password" : "current-password"}
            minLength={isNew ? 8 : undefined}
            required
            hint={isNew ? "At least 8 characters" : undefined}
            error={fields.password}
          />
          {error && <ErrorText>{error.message}</ErrorText>}
          <Button type="submit" disabled={isBusy}>
            {isBusy ? "Please wait..." : isNew ? "Create account" : "Log in"}
          </Button>
        </Form>
      </Main>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
  min-height: max(640px, calc(100vh - 70px));

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }
`;

const Side = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 40px;
  padding: 40px clamp(24px, 5vw, 80px);
  color: white;
  background: var(--peacock);

  svg {
    width: 150px;
  }
  ul {
    display: grid;
    gap: 14px;
    font-size: 20px;
  }
  li {
    display: flex;
    gap: 14px;
  }
  i {
    color: var(--marigold);
  }

  @media (max-width: 860px) {
    display: none;
  }
`;

const Main = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px var(--gutter) 64px;

  form {
    max-width: 440px;
  }
  form > button {
    width: 100%;
  }
`;

const Roles = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px;
    font-weight: 600;
    line-height: 1.3;
    border: 1px solid var(--line);
    border-radius: var(--radius-small);
    cursor: pointer;
  }
  label:hover {
    border-color: var(--teal);
  }
  label:has(:checked) {
    border-color: var(--peacock);
    background: var(--mist);
    box-shadow: inset 0 0 0 1px var(--peacock);
  }
  label:has(:focus-visible) {
    outline: 3px solid var(--marigold);
    outline-offset: 2px;
  }
  input {
    position: absolute;
    opacity: 0;
  }
  i {
    font-size: 22px;
    color: var(--teal);
  }
`;
