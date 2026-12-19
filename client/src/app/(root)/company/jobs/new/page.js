import { JobForm } from "@/app/components/JobForm";
import { PageTitle, SoftText } from "@/app/components/ui";

export default function NewJobPage() {
  return (
    <>
      <PageTitle>Post a job</PageTitle>
      <SoftText>We check every job before it goes live.</SoftText>
      <JobForm />
    </>
  );
}
