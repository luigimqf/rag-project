import type { ReactNode } from "react";

type AuthHeaderProps = {
  title: string;
  description: ReactNode;
  icon?: ReactNode;
};

export function AuthHeader({ title, description, icon }: AuthHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-2">
      {icon && (
        <span className="mb-2 flex size-11 items-center justify-center rounded-xl border bg-muted/50 [&_svg]:size-5">
          {icon}
        </span>
      )}
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="text-sm text-muted-foreground text-pretty">{description}</p>
    </div>
  );
}
