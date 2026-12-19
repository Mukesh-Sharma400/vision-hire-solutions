import { Dashboard } from "@/app/components/Dashboard";

export const metadata = { title: "Admin", robots: { index: false } };

const tabs = [
  { path: "/admin", label: "Overview", icon: "bi-grid" },
  { path: "/admin/companies", label: "Companies", icon: "bi-building" },
  { path: "/admin/jobs", label: "Jobs", icon: "bi-briefcase" },
  { path: "/admin/applications", label: "Applications", icon: "bi-send" },
  { path: "/admin/users", label: "Users", icon: "bi-people" },
  { path: "/admin/messages", label: "Messages", icon: "bi-envelope" },
];

export default function AdminLayout({ children }) {
  return (
    <Dashboard role="admin" tabs={tabs}>
      {children}
    </Dashboard>
  );
}
