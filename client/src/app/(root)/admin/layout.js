import { Dashboard } from "@/app/components/Dashboard";

export const metadata = { title: "Admin", robots: { index: false } };

export default function AdminLayout({ children }) {
  return <Dashboard role="admin">{children}</Dashboard>;
}
