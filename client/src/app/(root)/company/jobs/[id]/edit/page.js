"use client";

import { useParams } from "next/navigation";
import { JobForm } from "@/app/components/JobForm";
import { ErrorText, Notice, PageTitle } from "@/app/components/ui";
import { useApi } from "@/app/lib/useApi";

export default function EditJobPage() {
  const { id } = useParams();
  const { data, error } = useApi(`/company/jobs/${id}`);
  return (
    <>
      <PageTitle>Edit job</PageTitle>
      <Notice>
        An edited job is hidden from the site until it has been approved again.
      </Notice>
      {error && <ErrorText>{error.message}</ErrorText>}
      {data && <JobForm job={data.job} />}
    </>
  );
}
