import type { Metadata } from "next";
import { ForgotForm } from "@/components/auth-form";
import { AuthPage } from "@/components/auth-page";

export const metadata: Metadata = {
  title: "Forgot your password?",
  robots: { index: false },
};

export default function ForgotPage() {
  return (
    <AuthPage title="Forgot your password?">
      <ForgotForm />
    </AuthPage>
  );
}
