import { z } from "zod";

const PASSWORD_MIN_LENGTH = 8;

const emailField = z
  .string()
  .trim()
  .min(1, { error: "Informe seu e-mail." })
  .pipe(z.email({ error: "Informe um e-mail válido." }));

const newPasswordField = z
  .string()
  .min(PASSWORD_MIN_LENGTH, {
    error: `A senha deve ter pelo menos ${PASSWORD_MIN_LENGTH} caracteres.`,
  })
  .regex(/[A-Z]/, { error: "Inclua pelo menos uma letra maiúscula." })
  .regex(/[a-z]/, { error: "Inclua pelo menos uma letra minúscula." })
  .regex(/\d/, { error: "Inclua pelo menos um número." });

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, { error: "Informe sua senha." }),
});

export const forgotPasswordSchema = z.object({
  email: emailField,
});

export const resetPasswordSchema = z
  .object({
    password: newPasswordField,
    confirmPassword: z.string().min(1, { error: "Confirme sua nova senha." }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    error: "As senhas não coincidem.",
    path: ["confirmPassword"],
  });

export type LoginInput = z.infer<typeof loginSchema>;

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
