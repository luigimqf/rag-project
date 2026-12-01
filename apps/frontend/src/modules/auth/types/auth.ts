export type ActionResult = { success: true } | { success: false; error: string };

export type SocialProvider = "google" | "github" | "microsoft";

export type RouteAccess = "public" | "guest" | "protected";
