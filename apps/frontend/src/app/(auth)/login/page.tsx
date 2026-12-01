import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { AuthFormSkeleton } from "@/modules/auth/components/auth-form-skeleton";
import { AuthHeader } from "@/modules/auth/components/auth-header";
import { LoginForm } from "@/modules/auth/components/login-form";

export const metadata: Metadata = {
  title: "Entrar",
};

export default function LoginPage() {
  return (
    <>
      <AuthHeader
        title="Bem-vindo de volta"
        description={`Entre na sua conta para continuar suas análises no ${siteConfig.name}.`}
      />
      <Suspense fallback={<AuthFormSkeleton />}>
        <LoginForm />
      </Suspense>
    </>
  );
}
