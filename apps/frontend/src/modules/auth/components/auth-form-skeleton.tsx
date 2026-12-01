import { Skeleton } from "@/ui/skeleton";

type AuthFormSkeletonProps = {
  fields?: number;
};

const FIELD_KEYS = ["first", "second", "third"] as const;

export function AuthFormSkeleton({ fields = 2 }: AuthFormSkeletonProps) {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      {FIELD_KEYS.slice(0, fields).map((key) => (
        <div key={key} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-full" />
        </div>
      ))}
      <Skeleton className="h-9 w-full" />
    </div>
  );
}
