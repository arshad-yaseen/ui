import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { cn } from "@arshad/ui/lib/cn";

export type FieldsetLegendProps = FieldsetPrimitive.Legend.Props;

export function Legend({ className, ...props }: FieldsetLegendProps) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      className={cn(
        "cursor-default text-sm font-medium text-foreground select-none",
        "data-disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
