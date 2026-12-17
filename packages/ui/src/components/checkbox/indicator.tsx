import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

const MARK = "size-full opacity-0 transition-opacity duration-100 motion-reduce:transition-none";

export type CheckboxIndicatorProps = CheckboxPrimitive.Indicator.Props;

export function Indicator({ className, children, ...props }: CheckboxIndicatorProps) {
  return (
    <CheckboxPrimitive.Indicator
      data-slot="checkbox-indicator"
      className={cn(
        "group/checkbox-indicator grid size-full place-items-center *:col-start-1 *:row-start-1",
        "transition-[scale,opacity] duration-150 ease-out motion-reduce:transition-none",
        "data-starting-style:scale-75 data-starting-style:opacity-0",
        "data-ending-style:scale-75 data-ending-style:opacity-0 data-ending-style:duration-100",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <Icon
            name="Check"
            strokeWidth={1.75}
            className={cn(MARK, "group-data-checked/checkbox-indicator:opacity-100")}
          />
          <Icon
            name="Minus"
            strokeWidth={1.75}
            className={cn(MARK, "group-data-indeterminate/checkbox-indicator:opacity-100")}
          />
        </>
      )}
    </CheckboxPrimitive.Indicator>
  );
}
