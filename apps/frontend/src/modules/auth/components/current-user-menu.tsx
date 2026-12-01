import { getCurrentUser } from "../services/session.service";
import { UserMenu } from "./user-menu";

export async function CurrentUserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  return <UserMenu user={user} />;
}
