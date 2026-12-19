"use client";

import { Item, ListPage } from "@/app/components/ListPage";
import { Badge, Button } from "@/app/components/ui";
import { formatDate } from "@/app/lib/jobs";

const ROLES = { seeker: "Job seeker", company: "Company", admin: "Admin" };

const FILTERS = [
  { value: "", label: "All" },
  { value: "seeker", label: "Job seekers" },
  { value: "company", label: "Companies" },
  { value: "admin", label: "Admins" },
];

export default function AdminUsersPage() {
  return (
    <ListPage
      title="Users"
      path="/admin/users"
      filters={FILTERS}
      searchLabel="Name or email"
      empty="No users here."
      renderItem={(user, act) => (
        <Item
          title={user.name}
          lines={[
            user.email,
            `${ROLES[user.role]} / Joined on ${formatDate(user.createdAt)}`,
          ]}
          badge={user.isBlocked && <Badge status="blocked" />}
          actions={
            user.role !== "admin" && (
              <Button
                $light
                onClick={() =>
                  act(
                    "PATCH",
                    `/admin/users/${user._id}`,
                    { isBlocked: !user.isBlocked },
                    user.isBlocked ? "User unblocked" : "User blocked and logged out"
                  )
                }
              >
                {user.isBlocked ? "Unblock" : "Block"}
              </Button>
            )
          }
        />
      )}
    />
  );
}
