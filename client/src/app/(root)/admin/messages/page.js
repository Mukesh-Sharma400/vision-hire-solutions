"use client";

import { Item, ListPage, LongText, TextLink } from "@/app/components/ListPage";
import { Button } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const FILTERS = [
  { value: "new", label: "New" },
  { value: "handled", label: "Done" },
  { value: "", label: "All" },
];

export default function AdminMessagesPage() {
  return (
    <ListPage
      title="Messages"
      path="/admin/messages"
      filters={FILTERS}
      initialFilter="new"
      empty="No messages here."
      renderItem={(message, act) => (
        <Item
          title={message.name}
          lines={[`Sent on ${formatDate(message.createdAt)}`]}
          actions={
            <Button
              $light
              onClick={() =>
                act(
                  "PATCH",
                  `/admin/messages/${message._id}`,
                  { isHandled: !message.isHandled },
                  message.isHandled ? "Marked as new" : "Marked as done"
                )
              }
            >
              {message.isHandled ? "Mark as new" : "Mark as done"}
            </Button>
          }
        >
          <p className="d-flex flex-wrap gap-3">
            <TextLink href={`mailto:${message.email}`}>{message.email}</TextLink>
            {message.phone && (
              <TextLink href={`tel:${message.phone}`}>{message.phone}</TextLink>
            )}
          </p>
          <LongText>{message.message}</LongText>
        </Item>
      )}
    />
  );
}
