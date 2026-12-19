"use client";

import { Item, Links, ListPage, LongText } from "@/app/components/ListPage";
import { Button, TextLink } from "@/app/components/ui";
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
      empty={{ title: "No messages here" }}
      renderItem={(message, act) => (
        <Item
          title={message.name}
          lines={[`Sent on ${formatDate(message.createdAt)}`]}
          actions={
            <Button
              $kind="plain"
              onClick={() =>
                act(
                  "PATCH",
                  `/admin/messages/${message._id}`,
                  { isHandled: !message.isHandled },
                  message.isHandled ? "Marked as new" : "Marked as done",
                )
              }
            >
              {message.isHandled ? "Mark as new" : "Mark as done"}
            </Button>
          }
        >
          <Links>
            <TextLink href={`mailto:${message.email}`}>
              {message.email}
            </TextLink>
            {message.phone && (
              <TextLink href={`tel:${message.phone}`}>{message.phone}</TextLink>
            )}
          </Links>
          <LongText>{message.message}</LongText>
        </Item>
      )}
    />
  );
}
