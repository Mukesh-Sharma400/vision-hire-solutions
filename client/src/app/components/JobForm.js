"use client";

import { useRouter } from "next/navigation";
import { JOB_TYPES } from "@/app/lib/jobs";
import { toList, useSave } from "@/app/lib/useSave";
import {
  Button,
  Card,
  CardTitle,
  Columns,
  Field,
  Form,
  Select,
  TextArea,
} from "./ui";

// Adds a job, or edits `job` if given
export const JobForm = ({ job }) => {
  const router = useRouter();
  const { save, isSaving, fields } = useSave();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const saved = await save(
      job ? "PUT" : "POST",
      job ? `/company/jobs/${job._id}` : "/company/jobs",
      {
        ...values,
        tags: toList(values.tags, ","),
        responsibilities: toList(values.responsibilities, "\n"),
        qualifications: toList(values.qualifications, "\n"),
      },
      "Job sent for approval",
    );
    if (saved) router.push("/company");
  };

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <CardTitle>The basics</CardTitle>
        <Columns>
          <Field
            label="Job title"
            name="title"
            defaultValue={job?.title}
            maxLength={120}
            required
            error={fields.title}
          />
          <Field
            label="City"
            name="location"
            placeholder="Mumbai, India"
            defaultValue={job?.location}
            maxLength={100}
            required
            error={fields.location}
          />
          <Field
            as={Select}
            label="Job type"
            name="type"
            defaultValue={job?.type}
            error={fields.type}
          >
            {JOB_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </Field>
          <Field
            label="Average yearly salary (₹)"
            name="salary"
            type="number"
            min={1}
            step={1}
            placeholder="900000"
            defaultValue={job?.salary}
            required
            error={fields.salary}
          />
        </Columns>
        <Field
          label="Skills (optional)"
          name="tags"
          placeholder="React.js, CSS"
          hint="Up to 8, separated with commas. They help people find the job."
          defaultValue={job?.tags.join(", ")}
          error={fields.tags}
        />
        <CardTitle>The details</CardTitle>
        <Field
          as={TextArea}
          label="About this job"
          name="overview"
          defaultValue={job?.overview}
          maxLength={5000}
          required
          error={fields.overview}
        />
        <Field
          as={TextArea}
          label="What they'll do (optional)"
          name="responsibilities"
          hint="One on each line"
          defaultValue={job?.responsibilities.join("\n")}
          error={fields.responsibilities}
        />
        <Field
          as={TextArea}
          label="What they'll need (optional)"
          name="qualifications"
          hint="One on each line"
          defaultValue={job?.qualifications.join("\n")}
          error={fields.qualifications}
        />
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Sending..." : "Send for approval"}
        </Button>
      </Form>
    </Card>
  );
};
