"use client";

import { ResumeLink } from "@/app/components/ListPage";
import { PasswordForm } from "@/app/components/PasswordForm";
import { useAuth } from "@/app/components/Providers";
import {
  Button,
  Card,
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
      <PageTitle>My profile</PageTitle>
      <SoftText>Companies see this when you apply for their jobs.</SoftText>
      {error && <ErrorText>{error.message}</ErrorText>}
      {data && (
        <>
          <ResumeForm resume={data.profile.resume} onSaved={reload} />
          <ProfileForm profile={data.profile} />
        </>
      )}
      <PasswordForm />
    </>
  );
}

const ResumeForm = ({ resume, onSaved }) => {
  const { save, isSaving } = useSave();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (await save("PUT", "/seeker/resume", new FormData(form), "Resume saved")) {
      form.reset();
      onSaved();
    }
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <h2 className="h5 fw-bold">Resume</h2>
        {resume ? (
          <ResumeLink resume={resume} />
        ) : (
          <SoftText>You need a resume to apply for jobs.</SoftText>
        )}
        <Field
          as="input"
          label={resume ? "Replace it" : "Add your resume"}
          name="resume"
          type="file"
          accept="application/pdf"
          required
          hint="PDF, up to 2 MB. Applications you already sent keep the old one."
        />
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Uploading..." : "Upload"}
        </Button>
      </Form>
    </Card>
  );
};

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
      "Profile saved"
    );
    if (saved) setUser({ ...user, name: saved.profile.name });
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <h2 className="h5 fw-bold">Details</h2>
        <Columns>
          <Field label="Name" name="name" defaultValue={profile.name} maxLength={80} required error={fields.name} />
          <Field label="Email" defaultValue={profile.email} disabled />
          <Field label="Phone number" name="phone" type="tel" defaultValue={profile.phone} maxLength={20} error={fields.phone} />
          <Field label="Location" name="location" defaultValue={profile.location} maxLength={100} error={fields.location} />
        </Columns>
        <Field label="Headline" name="headline" placeholder="Frontend developer with 3 years of experience" defaultValue={profile.headline} maxLength={120} error={fields.headline} />
        <Field label="Skills" name="skills" hint="Separate them with commas" defaultValue={profile.skills.join(", ")} error={fields.skills} />
        <Button type="submit" disabled={isSaving}>
          Save profile
        </Button>
      </Form>
    </Card>
  );
};
