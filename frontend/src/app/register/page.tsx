import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth-form";
import { AuthPage } from "@/components/auth-page";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };

export default function RegisterPage() {
  return (
    <AuthPage title="Create an account">
      <RegisterForm />
    </AuthPage>
  );
}
