"use client";

import { PasswordForm } from "@/app/components/PasswordForm";
import {
  Badge,
  Button,
  Card,
  Columns,
  ErrorText,
  Field,
  Form,
  PageTitle,
  PillRow,
  TextArea,
} from "@/app/components/ui";
import { useApi } from "@/app/lib/useApi";
import { useSave } from "@/app/lib/useSave";

export default function CompanyProfilePage() {
  const { data, error, reload } = useApi("/company");
  return (
    <>
      <PillRow>
        <PageTitle>Company</PageTitle>
        {data && <Badge status={data.company.status} />}
      </PillRow>
      {error && <ErrorText>{error.message}</ErrorText>}
      {data && <CompanyForm company={data.company} onSaved={reload} />}
      <PasswordForm />
    </>
  );
}

const CompanyForm = ({ company, onSaved }) => {
  const { save, isSaving, fields } = useSave();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (await save("PUT", "/company", values, "Company details saved")) onSaved();
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <Columns>
          <Field label="Company name" name="name" defaultValue={company.name} maxLength={120} required hint="Changing it needs a new approval" error={fields.name} />
          <Field label="Website" name="website" type="url" placeholder="https://" defaultValue={company.website} maxLength={200} error={fields.website} />
          <Field label="Industry" name="industry" defaultValue={company.industry} maxLength={80} error={fields.industry} />
          <Field label="Location" name="location" defaultValue={company.location} maxLength={100} error={fields.location} />
        </Columns>
        <Field as={TextArea} label="About" name="about" defaultValue={company.about} maxLength={2000} hint="Shown on each of your jobs" error={fields.about} />
        <Button type="submit" disabled={isSaving}>
          Save
        </Button>
      </Form>
    </Card>
  );
};
