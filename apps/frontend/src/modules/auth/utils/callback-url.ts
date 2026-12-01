import { AUTHENTICATED_REDIRECT } from "../constants/route-access";

export function getSafeCallbackUrl(callbackUrl?: string | null) {
  if (!callbackUrl?.startsWith("/") || callbackUrl.startsWith("//")) {
    return AUTHENTICATED_REDIRECT;
  }

  return callbackUrl;
}
