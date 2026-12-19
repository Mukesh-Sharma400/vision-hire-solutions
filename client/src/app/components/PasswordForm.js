"use client";

import { useSave } from "@/app/lib/useSave";
import { Button, Card, CardTitle, Form, PasswordField } from "./ui";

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
        <CardTitle>Change password</CardTitle>
        <PasswordField
          label="Current password"
          name="currentPassword"
          autoComplete="current-password"
          required
          error={fields.currentPassword}
        />
        <PasswordField
          label="New password"
          name="newPassword"
          autoComplete="new-password"
          minLength={8}
          required
          hint="At least 8 characters. Other devices will be logged out."
          error={fields.newPassword}
        />
        <Button type="submit" $kind="plain" disabled={isSaving}>
          Change password
        </Button>
      </Form>
    </Card>
  );
};
