"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircleIcon, CircleCheckIcon, LockKeyholeIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { ROUTES } from "@/config/routes";
import { Alert, AlertDescription } from "@/ui/alert";
import { Button } from "@/ui/button";
import { FieldGroup } from "@/ui/field";
import { FormField } from "@/ui/form-field";
import { PasswordInput } from "@/ui/password-input";
import { Spinner } from "@/ui/spinner";
import { RESET_TOKEN_PARAM } from "../constants/session";
import { type ResetPasswordInput, resetPasswordSchema } from "../schemas/auth.schema";
import { resetPassword } from "../services/auth.service";
import { AuthHeader } from "./auth-header";
import { BackToLoginLink } from "./back-to-login-link";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get(RESET_TOKEN_PARAM);
  const [isPending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = form.handleSubmit((values) => {
    setFormError(null);
    startTransition(async () => {
      const result = await resetPassword(values, token);

      if (!result.success) {
        setFormError(result.error);
        return;
      }

      setIsCompleted(true);
    });
  });

  if (isCompleted) {
    return (
      <div className="flex flex-col gap-6">
        <AuthHeader
          icon={<CircleCheckIcon />}
          title="Senha redefinida"
          description="Sua senha foi atualizada com sucesso. Use a nova senha para acessar sua conta."
        />
        <Button asChild size="lg" className="w-full">
          <Link href={ROUTES.login}>Ir para o login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <AuthHeader
        icon={<LockKeyholeIcon />}
        title="Crie uma nova senha"
        description="Escolha uma senha forte que você ainda não tenha usado nesta conta."
      />
      <form noValidate onSubmit={onSubmit}>
        <FieldGroup>
          {formError && (
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          )}
          <FormField
            control={form.control}
            name="password"
            label="Nova senha"
            description="Mínimo de 8 caracteres, com letras maiúsculas, minúsculas e números."
          >
            {(field) => (
              <PasswordInput {...field} autoComplete="new-password" disabled={isPending} />
            )}
          </FormField>
          <FormField control={form.control} name="confirmPassword" label="Confirmar nova senha">
            {(field) => (
              <PasswordInput {...field} autoComplete="new-password" disabled={isPending} />
            )}
          </FormField>
          <div className="flex flex-col gap-2">
            <Button type="submit" size="lg" className="w-full" disabled={isPending}>
              {isPending && <Spinner />}
              Redefinir senha
            </Button>
            <BackToLoginLink />
          </div>
        </FieldGroup>
      </form>
    </div>
  );
}
