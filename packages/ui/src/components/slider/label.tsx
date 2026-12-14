import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "@arshad/ui/lib/cn";

export type SliderLabelProps = SliderPrimitive.Label.Props;

export function Label({ className, ...props }: SliderLabelProps) {
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      className={cn(
        "cursor-default text-sm/6 font-medium text-foreground select-none",
        "data-disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
