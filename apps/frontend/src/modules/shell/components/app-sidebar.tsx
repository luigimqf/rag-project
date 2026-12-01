import Link from "next/link";
import { Suspense } from "react";
import { ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { CurrentUserMenu } from "@/modules/auth/components/current-user-menu";
import { UserMenuSkeleton } from "@/modules/auth/components/user-menu-skeleton";
import { NewChatButton } from "@/modules/chat/components/new-chat-button";
import { SessionListLoader } from "@/modules/chat/components/session-list-loader";
import { SessionListSkeleton } from "@/modules/chat/components/session-list-skeleton";
import { Logo } from "@/ui/logo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/ui/sidebar";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="gap-3">
        <Link
          href={ROUTES.home}
          aria-label={`${siteConfig.name} — nova conversa`}
          className="px-2 pt-1"
        >
          <Logo />
        </Link>
        <NewChatButton />
      </SidebarHeader>
      <SidebarContent>
        <Suspense fallback={<SessionListSkeleton />}>
          <SessionListLoader />
        </Suspense>
      </SidebarContent>
      <SidebarFooter>
        <Suspense fallback={<UserMenuSkeleton />}>
          <CurrentUserMenu />
        </Suspense>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
