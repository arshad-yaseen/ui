import { Checkbox } from "@arshad/ui/components/checkbox";
import type { CheckboxRootProps } from "@arshad/ui/components/checkbox/root";
import { cn } from "@arshad/ui/lib/cn";

export function SelectBox({ className, ...props }: CheckboxRootProps) {
  return (
    <Checkbox.Root
      className={cn(
        "z-1 opacity-0 max-md:hidden pointer-coarse:hidden",
        "group-hover/row:opacity-100 group-has-focus-visible/row:opacity-100 group-has-data-popup-open/row:opacity-100 group-data-selecting/list:opacity-100",
        className,
      )}
      {...props}
    >
      <Checkbox.Indicator />
    </Checkbox.Root>
  );
}
