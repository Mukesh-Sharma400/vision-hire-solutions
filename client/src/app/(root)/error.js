"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";
import { Message } from "@/app/components/Message";
import { Button } from "@/app/components/ui";

export default function ErrorPage({ reset }) {
  const router = useRouter();
  return (
    <Message
      title="Something went wrong"
      text="We couldn't load this page. Please try again in a moment."
    >
      <Button
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
      >
        Try again
      </Button>
    </Message>
  );
}
