import { cn } from "@/lib/utils";
import { SidebarGroup, SidebarMenu, SidebarMenuItem } from "@/ui/sidebar";
import { Skeleton } from "@/ui/skeleton";

const SKELETON_WIDTHS = ["w-4/5", "w-3/5", "w-11/12", "w-2/3", "w-3/4", "w-1/2"] as const;

export function SessionListSkeleton() {
  return (
    <SidebarGroup aria-busy="true">
      <Skeleton className="mx-2 mb-3 h-3 w-16" />
      <SidebarMenu>
        {SKELETON_WIDTHS.map((width) => (
          <SidebarMenuItem key={width} className="flex h-8 items-center px-2">
            <Skeleton className={cn("h-4", width)} />
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
