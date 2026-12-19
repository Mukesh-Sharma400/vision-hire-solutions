import { Dashboard } from "@/app/components/Dashboard";

export const metadata = { title: "Company", robots: { index: false } };

const tabs = [
  { path: "/company", label: "Jobs", icon: "bi-briefcase" },
  { path: "/company/jobs/new", label: "Post a job", icon: "bi-plus-circle" },
  { path: "/company/profile", label: "Company", icon: "bi-building" },
];

export default function CompanyLayout({ children }) {
  return (
    <Dashboard role="company" tabs={tabs}>
      {children}
    </Dashboard>
  );
}
