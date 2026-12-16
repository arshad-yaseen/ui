import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "@arshad/ui/lib/cn";

export type FieldDescriptionProps = FieldPrimitive.Description.Props;

export function Description({ className, ...props }: FieldDescriptionProps) {
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={cn(
        "text-sm text-pretty text-neutral-600 dark:text-neutral-400",
        "data-disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
