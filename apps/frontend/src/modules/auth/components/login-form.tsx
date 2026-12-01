"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircleIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { ROUTES } from "@/config/routes";
import { Alert, AlertDescription } from "@/ui/alert";
import { Button } from "@/ui/button";
import { FieldGroup, FieldSeparator } from "@/ui/field";
import { FormField } from "@/ui/form-field";
import { Input } from "@/ui/input";
import { PasswordInput } from "@/ui/password-input";
import { Spinner } from "@/ui/spinner";
import { CALLBACK_URL_PARAM } from "../constants/session";
import { type LoginInput, loginSchema } from "../schemas/auth.schema";
import { signIn } from "../services/auth.service";
import { SocialLogin } from "./social-login";

export function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get(CALLBACK_URL_PARAM);
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = form.handleSubmit((values) => {
    setFormError(null);
    startTransition(async () => {
      const result = await signIn(values, callbackUrl);

      if (!result.success) {
        setFormError(result.error);
      }
    });
  });

  return (
    <div className="flex flex-col gap-6">
      <form noValidate onSubmit={onSubmit}>
        <FieldGroup>
          {formError && (
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          )}
          <FormField control={form.control} name="email" label="E-mail">
            {(field) => (
              <Input
                {...field}
                type="email"
                autoComplete="email"
                placeholder="voce@empresa.com"
                disabled={isPending}
              />
            )}
          </FormField>
          <FormField
            control={form.control}
            name="password"
            label="Senha"
            labelAddon={
              <Link
                href={ROUTES.forgotPassword}
                className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Esqueceu a senha?
              </Link>
            }
          >
            {(field) => (
              <PasswordInput
                {...field}
                autoComplete="current-password"
                placeholder="••••••••"
                disabled={isPending}
              />
            )}
          </FormField>
          <Button type="submit" size="lg" className="w-full" disabled={isPending}>
            {isPending && <Spinner />}
            Entrar
          </Button>
        </FieldGroup>
      </form>
      <FieldSeparator>ou continue com</FieldSeparator>
      <SocialLogin callbackUrl={callbackUrl} disabled={isPending} />
    </div>
  );
}
