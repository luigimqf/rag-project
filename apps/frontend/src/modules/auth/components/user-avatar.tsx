import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/ui/avatar";
import type { User } from "../types/user";
import { getInitials } from "../utils/get-initials";

type UserAvatarProps = {
  user: Pick<User, "name" | "avatarUrl">;
  className?: string;
};

export function UserAvatar({ user, className }: UserAvatarProps) {
  return (
    <Avatar className={cn("size-8 rounded-lg", className)}>
      {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
      <AvatarFallback className="rounded-lg">{getInitials(user.name)}</AvatarFallback>
    </Avatar>
  );
}
