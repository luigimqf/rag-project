import { cookies } from "next/headers";
import { SESSION_COOKIE } from "../constants/session";
import { MOCK_USER } from "../mocks/user.mock";
import type { User } from "../types/user";

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();

  if (!cookieStore.has(SESSION_COOKIE)) {
    return null;
  }

  return MOCK_USER;
}
