"use client";

import { MoreHorizontalIcon, PencilIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ROUTES } from "@/config/routes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import { SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/ui/sidebar";
import type { ChatSession } from "../types/chat";
import { DeleteSessionDialog } from "./delete-session-dialog";
import { RenameSessionDialog } from "./rename-session-dialog";

type SessionDialog = "rename" | "delete";

type SessionItemProps = {
  session: ChatSession;
  isActive: boolean;
  onRename: (sessionId: string, title: string) => void;
  onDelete: (sessionId: string) => void;
};

export function SessionItem({ session, isActive, onRename, onDelete }: SessionItemProps) {
  const { isMobile } = useSidebar();
  const [openDialog, setOpenDialog] = useState<SessionDialog | null>(null);

  const closeDialog = () => setOpenDialog(null);

  const handleDialogChange = (dialog: SessionDialog) => (open: boolean) =>
    setOpenDialog(open ? dialog : null);

  const confirmRename = (title: string) => {
    onRename(session.id, title);
    closeDialog();
  };

  const confirmDelete = () => {
    onDelete(session.id);
    closeDialog();
  };

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive} tooltip={session.title}>
        <Link href={ROUTES.chatSession(session.id)}>
          <span>{session.title}</span>
        </Link>
      </SidebarMenuButton>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuAction showOnHover aria-label={`Ações da conversa ${session.title}`}>
            <MoreHorizontalIcon />
          </SidebarMenuAction>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-44"
          side={isMobile ? "bottom" : "right"}
          align={isMobile ? "end" : "start"}
        >
          <DropdownMenuItem onSelect={() => setOpenDialog("rename")}>
            <PencilIcon />
            Renomear
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setOpenDialog("delete")}>
            <Trash2Icon />
            Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <RenameSessionDialog
        open={openDialog === "rename"}
        currentTitle={session.title}
        onOpenChange={handleDialogChange("rename")}
        onConfirm={confirmRename}
      />
      <DeleteSessionDialog
        open={openDialog === "delete"}
        sessionTitle={session.title}
        onOpenChange={handleDialogChange("delete")}
        onConfirm={confirmDelete}
      />
    </SidebarMenuItem>
  );
}
