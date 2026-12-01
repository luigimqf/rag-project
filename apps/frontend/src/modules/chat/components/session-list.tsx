"use client";

import { MessageSquareDashedIcon, SearchIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useMemo, useState } from "react";
import { toast } from "sonner";
import { ROUTES } from "@/config/routes";
import { normalizeText } from "@/lib/normalize-text";
import { Label } from "@/ui/label";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInput,
  SidebarMenu,
} from "@/ui/sidebar";
import type { GroupedChatSession } from "../types/chat";
import { groupSessions } from "../utils/session-groups";
import { SessionItem } from "./session-item";

type SessionListProps = {
  initialSessions: GroupedChatSession[];
};

export function SessionList({ initialSessions }: SessionListProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sessions, setSessions] = useState(initialSessions);
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const normalizedQuery = normalizeText(query);
    const matches = normalizedQuery
      ? sessions.filter((session) => normalizeText(session.title).includes(normalizedQuery))
      : sessions;

    return groupSessions(matches);
  }, [sessions, query]);

  const renameSession = (sessionId: string, title: string) => {
    setSessions((current) =>
      current.map((session) => (session.id === sessionId ? { ...session, title } : session)),
    );
    toast.success("Conversa renomeada.");
  };

  const deleteSession = (sessionId: string) => {
    setSessions((current) => current.filter((session) => session.id !== sessionId));
    toast.success("Conversa excluída.");

    if (pathname === ROUTES.chatSession(sessionId)) {
      router.push(ROUTES.home);
    }
  };

  if (sessions.length === 0) {
    return (
      <SessionListMessage
        icon={<MessageSquareDashedIcon />}
        text="Suas conversas aparecerão aqui."
      />
    );
  }

  return (
    <>
      <SidebarGroup className="py-0">
        <Label htmlFor="session-search" className="sr-only">
          Buscar conversas
        </Label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 text-muted-foreground" />
          <SidebarInput
            id="session-search"
            type="search"
            value={query}
            placeholder="Buscar conversas"
            className="pl-8"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </SidebarGroup>
      {groups.length === 0 && (
        <SessionListMessage icon={<SearchIcon />} text="Nenhuma conversa encontrada." />
      )}
      {groups.map((group) => (
        <SidebarGroup key={group.key}>
          <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {group.sessions.map((session) => (
                <SessionItem
                  key={session.id}
                  session={session}
                  isActive={pathname === ROUTES.chatSession(session.id)}
                  onRename={renameSession}
                  onDelete={deleteSession}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}

type SessionListMessageProps = {
  icon: ReactNode;
  text: string;
};

function SessionListMessage({ icon, text }: SessionListMessageProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-8 text-center text-sm text-muted-foreground group-data-[collapsible=icon]:hidden [&_svg]:size-5">
      {icon}
      <p>{text}</p>
    </div>
  );
}
