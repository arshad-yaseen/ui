import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "@arshad/ui/lib/cn";

export type SliderValueProps = SliderPrimitive.Value.Props;

export function Value({ className, ...props }: SliderValueProps) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-value"
      className={cn(
        "text-end text-sm/6 text-neutral-600 tabular-nums dark:text-neutral-400",
        "data-disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
