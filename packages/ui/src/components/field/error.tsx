import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "@arshad/ui/lib/cn";

export type FieldErrorProps = FieldPrimitive.Error.Props;

export function Error({ className, ...props }: FieldErrorProps) {
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      className={cn("text-sm text-pretty text-danger-700 dark:text-danger-400", className)}
      {...props}
    />
  );
}
