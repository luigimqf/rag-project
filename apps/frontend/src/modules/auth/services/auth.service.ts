"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { UNAUTHENTICATED_REDIRECT } from "../constants/route-access";
import { SESSION_COOKIE, SESSION_MAX_AGE_IN_SECONDS } from "../constants/session";
import { MOCK_SESSION_TOKEN } from "../mocks/user.mock";
import {
  type ForgotPasswordInput,
  forgotPasswordSchema,
  type LoginInput,
  loginSchema,
  type ResetPasswordInput,
  resetPasswordSchema,
} from "../schemas/auth.schema";
import type { ActionResult, SocialProvider } from "../types/auth";
import { getSafeCallbackUrl } from "../utils/callback-url";

async function startSession(token: string) {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_IN_SECONDS,
  });
}

export async function signIn(
  input: LoginInput,
  callbackUrl?: string | null,
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);

  if (!parsed.success) {
    return { success: false, error: "Verifique os dados informados e tente novamente." };
  }

  await startSession(MOCK_SESSION_TOKEN);
  redirect(getSafeCallbackUrl(callbackUrl));
}

export async function signInWithProvider(
  _provider: SocialProvider,
  callbackUrl?: string | null,
): Promise<ActionResult> {
  await startSession(MOCK_SESSION_TOKEN);
  redirect(getSafeCallbackUrl(callbackUrl));
}

export async function signOut() {
  const cookieStore = await cookies();

  cookieStore.delete(SESSION_COOKIE);
  redirect(UNAUTHENTICATED_REDIRECT);
}

export async function requestPasswordReset(input: ForgotPasswordInput): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(input);

  if (!parsed.success) {
    return { success: false, error: "Informe um e-mail válido." };
  }

  return { success: true };
}

export async function resetPassword(
  input: ResetPasswordInput,
  token?: string | null,
): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse(input);

  if (!parsed.success || !token) {
    return { success: false, error: "Link de redefinição inválido ou expirado." };
  }

  return { success: true };
}
