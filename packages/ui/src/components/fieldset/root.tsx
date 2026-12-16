import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { cn } from "@arshad/ui/lib/cn";

export type FieldsetRootProps = FieldsetPrimitive.Root.Props;

export function Root({ className, ...props }: FieldsetRootProps) {
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      className={cn("flex w-full min-w-0 flex-col gap-7", className)}
      {...props}
    />
  );
}
