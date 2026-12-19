import { Dashboard } from "@/app/components/Dashboard";

export const metadata = { title: "Company", robots: { index: false } };

export default function CompanyLayout({ children }) {
  return <Dashboard role="company">{children}</Dashboard>;
}
