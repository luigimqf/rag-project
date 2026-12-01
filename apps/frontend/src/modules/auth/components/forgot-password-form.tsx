"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircleIcon, KeyRoundIcon, MailCheckIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Alert, AlertDescription } from "@/ui/alert";
import { Button } from "@/ui/button";
import { FieldGroup } from "@/ui/field";
import { FormField } from "@/ui/form-field";
import { Input } from "@/ui/input";
import { Spinner } from "@/ui/spinner";
import { type ForgotPasswordInput, forgotPasswordSchema } from "../schemas/auth.schema";
import { requestPasswordReset } from "../services/auth.service";
import { AuthHeader } from "./auth-header";
import { BackToLoginLink } from "./back-to-login-link";

export function ForgotPasswordForm() {
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const submitRequest = (values: ForgotPasswordInput) => {
    setFormError(null);
    startTransition(async () => {
      const result = await requestPasswordReset(values);

      if (!result.success) {
        setFormError(result.error);
        return;
      }

      setSentTo(values.email);
    });
  };

  if (sentTo) {
    return (
      <div className="flex flex-col gap-6">
        <AuthHeader
          icon={<MailCheckIcon />}
          title="Verifique seu e-mail"
          description={
            <>
              Se existir uma conta para{" "}
              <span className="font-medium text-foreground">{sentTo}</span>, você receberá um link
              para redefinir sua senha em instantes.
            </>
          }
        />
        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            disabled={isPending}
            onClick={() => submitRequest({ email: sentTo })}
          >
            {isPending && <Spinner />}
            Reenviar e-mail
          </Button>
          <BackToLoginLink />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        icon={<KeyRoundIcon />}
        title="Esqueceu sua senha?"
        description="Informe o e-mail da sua conta e enviaremos um link para você criar uma nova senha."
      />
      <form noValidate onSubmit={form.handleSubmit(submitRequest)}>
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
          <div className="flex flex-col gap-2">
            <Button type="submit" size="lg" className="w-full" disabled={isPending}>
              {isPending && <Spinner />}
              Enviar link de redefinição
            </Button>
            <BackToLoginLink />
          </div>
        </FieldGroup>
      </form>
    </div>
  );
}
