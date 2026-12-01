import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFormSkeleton } from "@/modules/auth/components/auth-form-skeleton";
import { ResetPasswordForm } from "@/modules/auth/components/reset-password-form";

export const metadata: Metadata = {
  title: "Redefinir senha",
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<AuthFormSkeleton />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
