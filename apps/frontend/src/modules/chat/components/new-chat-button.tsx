import { SquarePenIcon } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/ui/sidebar";
import { NEW_CHAT_TITLE } from "../constants/chat";

export function NewChatButton() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton asChild tooltip={NEW_CHAT_TITLE} variant="outline">
          <Link href={ROUTES.home}>
            <SquarePenIcon />
            <span>{NEW_CHAT_TITLE}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
