export const ROUTES = {
  home: "/",
  login: "/login",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  chatSession: (sessionId: string) => `/chat/${sessionId}`,
} as const;
