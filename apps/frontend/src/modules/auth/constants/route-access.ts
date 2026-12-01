import { ROUTES } from "@/config/routes";

export const PUBLIC_ROUTES: readonly string[] = [];

export const GUEST_ROUTES: readonly string[] = [
  ROUTES.login,
  ROUTES.forgotPassword,
  ROUTES.resetPassword,
];

export const AUTHENTICATED_REDIRECT = ROUTES.home;

export const UNAUTHENTICATED_REDIRECT = ROUTES.login;
