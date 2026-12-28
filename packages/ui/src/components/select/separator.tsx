import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "@arshad/ui/lib/cn";

export type SelectSeparatorProps = SelectPrimitive.Separator.Props;

export function Separator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "mx-2.5 my-1 border-t-hairline border-black/10 dark:border-white/10",
        className,
      )}
      {...props}
    />
  );
}
