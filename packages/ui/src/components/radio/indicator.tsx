import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

export type RadioIndicatorProps = RadioPrimitive.Indicator.Props;

export function Indicator({ className, children, ...props }: RadioIndicatorProps) {
  return (
    <RadioPrimitive.Indicator
      data-slot="radio-indicator"
      className={cn(
        "grid size-full place-items-center",
        "transition-[scale,opacity] duration-150 ease-out motion-reduce:transition-none",
        "data-starting-style:scale-75 data-starting-style:opacity-0",
        "data-ending-style:scale-75 data-ending-style:opacity-0 data-ending-style:duration-100",
        className,
      )}
      {...props}
    >
      {children ?? <Icon name="Dot" className="size-full" />}
    </RadioPrimitive.Indicator>
  );
}
