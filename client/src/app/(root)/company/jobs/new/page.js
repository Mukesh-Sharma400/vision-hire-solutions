import { JobForm } from "@/app/components/JobForm";
import { PageTitle } from "@/app/components/ui";

export default function NewJobPage() {
  return (
    <>
      <PageTitle>Post a job</PageTitle>
      <JobForm />
    </>
  );
}
