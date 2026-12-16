import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "@arshad/ui/lib/cn";

export type RadioGroupProps<Value = unknown> = RadioGroupPrimitive.Props<Value>;

export function Group<Value>({ className, ...props }: RadioGroupProps<Value>) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("flex min-w-0 flex-col gap-2.5 pointer-coarse:gap-7", className)}
      {...props}
    />
  );
}
