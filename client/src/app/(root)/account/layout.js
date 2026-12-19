import { Dashboard } from "@/app/components/Dashboard";

export const metadata = { title: "My account", robots: { index: false } };

const tabs = [
  { path: "/account", label: "Applications", icon: "bi-send" },
  { path: "/account/saved", label: "Saved jobs", icon: "bi-bookmark" },
  { path: "/account/profile", label: "Profile", icon: "bi-person" },
];

export default function AccountLayout({ children }) {
  return (
    <Dashboard role="seeker" tabs={tabs}>
      {children}
    </Dashboard>
  );
}
