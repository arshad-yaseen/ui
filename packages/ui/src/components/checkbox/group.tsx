import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import { cn } from "@arshad/ui/lib/cn";

export type CheckboxGroupProps = CheckboxGroupPrimitive.Props;

export function Group({ className, ...props }: CheckboxGroupProps) {
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      className={cn("flex min-w-0 flex-col gap-2.5 pointer-coarse:gap-7", className)}
      {...props}
    />
  );
}
