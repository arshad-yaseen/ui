import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "@arshad/ui/lib/cn";

export type FieldLabelProps = FieldPrimitive.Label.Props;

export function Label({ className, ...props }: FieldLabelProps) {
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      className={cn(
        "cursor-default text-sm font-medium text-foreground select-none",
        "data-disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
