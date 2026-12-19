import { Dashboard } from "@/app/components/Dashboard";

export const metadata = { title: "My account", robots: { index: false } };

export default function AccountLayout({ children }) {
  return <Dashboard role="seeker">{children}</Dashboard>;
}
