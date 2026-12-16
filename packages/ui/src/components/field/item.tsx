import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "@arshad/ui/lib/cn";

export type FieldItemProps = FieldPrimitive.Item.Props;

export function Item({ className, ...props }: FieldItemProps) {
  return (
    <FieldPrimitive.Item
      data-slot="field-item"
      className={cn(
        "flex min-w-0 items-start gap-2 text-sm",
        "*:data-[slot=checkbox]:translate-y-[calc(0.5lh-50%)] *:data-[slot=radio]:translate-y-[calc(0.5lh-50%)] *:data-[slot=switch]:translate-y-[calc(0.5lh-50%)]",
        className,
      )}
      {...props}
    />
  );
}
