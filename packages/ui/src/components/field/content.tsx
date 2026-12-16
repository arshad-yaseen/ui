import type { ComponentProps } from "react";
import { cn } from "@arshad/ui/lib/cn";

export type FieldContentProps = ComponentProps<"div">;

export function Content({ className, ...props }: FieldContentProps) {
  return (
    <div
      data-slot="field-content"
      className={cn("flex min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}
