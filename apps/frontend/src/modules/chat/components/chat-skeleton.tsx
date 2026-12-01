import { Skeleton } from "@/ui/skeleton";

export function ChatSkeleton() {
  return (
    <div className="flex h-svh flex-col" aria-busy="true">
      <div className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
        <Skeleton className="size-7" />
        <Skeleton className="h-4 w-48" />
      </div>
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-8">
        <Skeleton className="h-10 w-2/3 self-end rounded-2xl" />
        <div className="flex gap-3">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2 pt-1">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-3/4" />
            <div className="mt-2 flex gap-2">
              <Skeleton className="h-7 w-48 rounded-full" />
              <Skeleton className="h-7 w-44 rounded-full" />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pb-10">
        <Skeleton className="h-24 w-full rounded-2xl" />
      </div>
    </div>
  );
}
