import { Message } from "@/app/components/Message";
import { LinkButton } from "@/app/components/ui";

export default function NotFound() {
  return (
    <Message
      title="Page not found"
      text="This page doesn't exist, or the job is no longer available."
    >
      <LinkButton href="/jobs">See all jobs</LinkButton>
    </Message>
  );
}
