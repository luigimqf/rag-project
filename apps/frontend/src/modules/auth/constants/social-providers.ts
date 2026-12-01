import type { SocialProvider } from "../types/auth";

export const SOCIAL_PROVIDERS: readonly { id: SocialProvider; label: string }[] = [
  { id: "google", label: "Google" },
  { id: "microsoft", label: "Microsoft" },
  { id: "github", label: "GitHub" },
];
