import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "@arshad/ui/lib/cn";

export type SliderControlProps = SliderPrimitive.Control.Props;

export function Control({ className, ...props }: SliderControlProps) {
  return (
    <SliderPrimitive.Control
      data-slot="slider-control"
      className={cn(
        "group/slider-control relative col-span-full flex h-(--slider-size) w-full items-center",
        "touch-target cursor-pointer touch-none select-none",
        "data-[orientation=vertical]:h-auto data-[orientation=vertical]:min-h-32 data-[orientation=vertical]:w-(--slider-size) data-[orientation=vertical]:flex-1 data-[orientation=vertical]:justify-center",
        "data-dragging:cursor-grabbing",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
