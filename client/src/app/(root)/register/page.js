import { AuthForm } from "@/app/components/AuthForm";

export const metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }) {
  const { next, role } = await searchParams;
  return (
    <AuthForm
      mode="register"
      next={String(next ?? "")}
      initialRole={role === "company" ? "company" : "seeker"}
    />
  );
}
