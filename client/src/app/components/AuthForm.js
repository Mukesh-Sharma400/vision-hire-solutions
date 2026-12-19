"use client";

import Link from "next/link";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import { DASHBOARDS, useAuth } from "./Providers";
import {
  Button,
  Card,
  ErrorText,
  Field,
  Form,
  PageTitle,
  Pill,
  PillRow,
  SoftText,
} from "./ui";

// Only an address on this site, so a link can't send people elsewhere after login
const isLocalPath = (path) => /^\/(?![/\\])[^\\]*$/.test(path ?? "");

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
    if (user) router.replace(nextPath ?? DASHBOARDS[user.role]);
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
      <Card>
        <Form onSubmit={handleSubmit}>
          <PageTitle>{isNew ? "Create your account" : "Welcome back"}</PageTitle>
          {isNew && (
            <PillRow role="group" aria-label="I want to">
              <Pill aria-pressed={role === "seeker"} onClick={() => setRole("seeker")}>
                Find a job
              </Pill>
              <Pill aria-pressed={role === "company"} onClick={() => setRole("company")}>
                Hire people
              </Pill>
            </PillRow>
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
          <Field
            label="Password"
            name="password"
            type="password"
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
          <SoftText>
            {isNew ? "Already have an account? " : "New here? "}
            <Link href={`${isNew ? "/login" : "/register"}${query}`}>
              <b>{isNew ? "Log in" : "Create an account"}</b>
            </Link>
          </SoftText>
        </Form>
      </Card>
    </Wrapper>
  );
};

const Wrapper = styled.main`
  max-width: 520px;
  margin: 2rem auto 5rem;
`;
