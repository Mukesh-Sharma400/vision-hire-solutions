"use client";

import { useSave } from "@/app/lib/useSave";
import { Button, Card, Field, Form } from "./ui";

export const PasswordForm = () => {
  const { save, isSaving, fields } = useSave();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (await save("POST", "/auth/password", values, "Password changed")) {
      form.reset();
    }
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <h2 className="h5 fw-bold">Change password</h2>
        <Field
          label="Current password"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          error={fields.currentPassword}
        />
        <Field
          label="New password"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          hint="At least 8 characters. Other devices will be logged out."
          error={fields.newPassword}
        />
        <Button type="submit" disabled={isSaving}>
          Change password
        </Button>
      </Form>
    </Card>
  );
};
