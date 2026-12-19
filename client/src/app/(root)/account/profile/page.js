"use client";

import { ResumeLink } from "@/app/components/ListPage";
import { PasswordForm } from "@/app/components/PasswordForm";
import { useAuth } from "@/app/components/Providers";
import { ResumeUpload } from "@/app/components/ResumeUpload";
import {
  Button,
  Card,
  CardTitle,
  Columns,
  ErrorText,
  Field,
  Form,
  PageTitle,
  SoftText,
} from "@/app/components/ui";
import { useApi } from "@/app/lib/useApi";
import { toList, useSave } from "@/app/lib/useSave";

export default function ProfilePage() {
  const { data, error, reload } = useApi("/seeker/profile");
  return (
    <>
      <PageTitle>Profile and resume</PageTitle>
      <SoftText>Companies see this when you apply for their jobs.</SoftText>
      {error && <ErrorText>{error.message}</ErrorText>}
      {data && (
        <>
          <Resume resume={data.profile.resume} onSaved={reload} />
          <ProfileForm profile={data.profile} />
        </>
      )}
      <PasswordForm />
    </>
  );
}

const Resume = ({ resume, onSaved }) => (
  <Card>
    <Form as="div">
      <CardTitle>Resume</CardTitle>
      {resume && (
        <p>
          <ResumeLink resume={resume} />
        </p>
      )}
      <ResumeUpload
        label={resume ? "Replace your resume" : "Add your resume"}
        onSaved={onSaved}
      />
      {resume && (
        <SoftText>
          Applications you already sent keep the resume they had.
        </SoftText>
      )}
    </Form>
  </Card>
);

const ProfileForm = ({ profile }) => {
  const { user, setUser } = useAuth();
  const { save, isSaving, fields } = useSave();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const saved = await save(
      "PUT",
      "/seeker/profile",
      { ...values, skills: toList(values.skills, ",") },
      "Profile saved",
    );
    if (saved) setUser({ ...user, name: saved.profile.name });
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <CardTitle>Your details</CardTitle>
        <Columns>
          <Field
            label="Name"
            name="name"
            defaultValue={profile.name}
            maxLength={80}
            required
            error={fields.name}
          />
          <Field label="Email" defaultValue={profile.email} disabled />
          <Field
            label="Phone number (optional)"
            name="phone"
            type="tel"
            defaultValue={profile.phone}
            maxLength={20}
            error={fields.phone}
          />
          <Field
            label="Location (optional)"
            name="location"
            defaultValue={profile.location}
            maxLength={100}
            error={fields.location}
          />
        </Columns>
        <Field
          label="What you do (optional)"
          name="headline"
          placeholder="Frontend developer with 3 years of experience"
          defaultValue={profile.headline}
          maxLength={120}
          error={fields.headline}
        />
        <Field
          label="Skills (optional)"
          name="skills"
          hint="Separate them with commas"
          defaultValue={profile.skills.join(", ")}
          error={fields.skills}
        />
        <Button type="submit" disabled={isSaving}>
          Save profile
        </Button>
      </Form>
    </Card>
  );
};
