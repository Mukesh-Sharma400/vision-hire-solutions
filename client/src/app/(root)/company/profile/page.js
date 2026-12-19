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
        <PageTitle>Company details</PageTitle>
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
    if (await save("PUT", "/company", values, "Company details saved"))
      onSaved();
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <Columns>
          <Field
            label="Company name"
            name="name"
            defaultValue={company.name}
            maxLength={120}
            required
            hint="If you change it, we check your company again"
            error={fields.name}
          />
          <Field
            label="Website (optional)"
            name="website"
            type="url"
            placeholder="https://"
            defaultValue={company.website}
            maxLength={200}
            error={fields.website}
          />
          <Field
            label="Industry (optional)"
            name="industry"
            defaultValue={company.industry}
            maxLength={80}
            error={fields.industry}
          />
          <Field
            label="City (optional)"
            name="location"
            defaultValue={company.location}
            maxLength={100}
            error={fields.location}
          />
        </Columns>
        <Field
          as={TextArea}
          label="About the company (optional)"
          name="about"
          defaultValue={company.about}
          maxLength={2000}
          hint="Shown on each of your jobs"
          error={fields.about}
        />
        <Button type="submit" disabled={isSaving}>
          Save
        </Button>
      </Form>
    </Card>
  );
};
