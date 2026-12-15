import type { Metadata } from "next";
import { ResetForm } from "@/components/auth-form";
import { AuthPage } from "@/components/auth-page";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false },
  // Keeps the key in the link from being passed on to other sites.
  referrer: "no-referrer",
};

export default function ResetPage() {
  return (
    <AuthPage title="Choose a new password">
      <ResetForm />
    </AuthPage>
  );
}
