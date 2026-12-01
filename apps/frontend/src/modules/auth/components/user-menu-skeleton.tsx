import { Skeleton } from "@/ui/skeleton";

export function UserMenuSkeleton() {
  return (
    <div className="flex h-12 items-center gap-2 p-2" aria-busy="true">
      <Skeleton className="size-8 rounded-lg" />
      <div className="flex flex-1 flex-col gap-1.5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
  );
}
