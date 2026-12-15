import type { Metadata } from "next";
import { LoginForm } from "@/components/auth-form";
import { AuthPage } from "@/components/auth-page";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthPage title="Log in">
      <LoginForm />
    </AuthPage>
  );
}
